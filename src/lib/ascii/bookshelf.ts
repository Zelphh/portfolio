import type { StudyKind } from '@/content/types'
import { type BoxPoint, type CellField, mulberry32, type Rgb, smooth } from './field'

/**
 * The studies as books on a shelf, drawn like the orbit: every cell of the
 * grid is filled in with a letter, a colour tag and a brightness.
 *
 * Each study is a spine in its kind's colour (degree yellow, course moss,
 * exam sand) with its short title written down it; the rest of the shelf is
 * filled with dim, unnamed books and the odd stack lying flat, so the
 * studies read as the ones that matter on an otherwise ordinary shelf. One
 * still in progress has a bookmark sticking out of the top.
 *
 * A lamp hangs over the shelf and dust drifts in its light. Hovering a study
 * (or focusing it from outside, from its tab) pulls the book up off the
 * shelf and writes its full name above it, so it is easy to click. The
 * selected study is the one lying open below the shelf: its book rises out
 * of the row and leaves a dotted outline where it stood, and drops back in
 * once another one is picked.
 *
 * Everything is laid out in whole cells rather than frame units: books are
 * rectangles, and cells keep their edges crisp at any size.
 *
 * The first time it is on screen the plank draws itself across, the lamp
 * comes on and the books drop onto the shelf one by one.
 */

export interface ShelfBook {
  /** Full name, written above the book while it is pulled out. */
  readonly name: string
  /** Short title written down the spine. */
  readonly spine: string
  readonly kind: StudyKind
  /** Gets a bookmark: still being read. */
  readonly inProgress?: boolean
}

/**
 * dim, degree, course, certification, wood, dark wood, four filler book
 * colours, lamp light, leaf, pot, label
 */
export const SHELF_COLORS: readonly Rgb[] = [
  [109, 112, 101],
  [231, 231, 74],
  [143, 160, 114],
  [179, 165, 138],
  [150, 116, 80],
  [96, 82, 64],
  [92, 96, 86],
  [110, 100, 84],
  [86, 96, 100],
  [116, 94, 88],
  [255, 226, 160],
  [120, 152, 92],
  [168, 108, 70],
  [242, 242, 236],
]
const DIM = 0
const KIND_TAG: Readonly<Record<StudyKind, number>> = {
  degree: 1,
  course: 2,
  certification: 3,
}
const WOOD = 4
const WOOD_DARK = 5
const FILLER_TAGS = [6, 7, 8, 9] as const
const LIGHT = 10
const LEAF = 11
const POT = 12
const LABEL = 13

/** By the time the plank is drawn and every book is on the shelf. */
export const SHELF_SETTLED = 3

/** Columns a study's spine takes: two edges and a three-wide face. */
const STUDY_W = 5
/** Rows a pulled-out book rises. */
const PULL = 2
/** When the plank starts drawing, and how long it takes. */
const PLANK_AT = 0
const PLANK_FOR = 0.6
/** When the first book drops, the gap to the next, and how long a drop takes. */
const DROP_AT = 0.35
const DROP_GAP = 0.06
const DROP_FOR = 0.35

/** Laid out once per grid; `study` is the index into the books, if any. */
type Item =
  | {
      type: 'book'
      x: number
      w: number
      h: number
      tag: number
      texture: number
      study: number | null
    }
  | { type: 'stack'; x: number; widths: number[]; tag: number[] }

interface Mote {
  x: number
  y: number
  phase: number
  drift: number
}

export class BookshelfField implements CellField {
  readonly chars: string[]
  readonly tags: Uint8Array
  readonly lum: Float32Array
  /** The study under the pointer, if any. */
  hovered: number | null = null

  private readonly items: Item[] = []
  private readonly motes: Mote[] = []
  /** 0..1 per study, how far it is pulled out. */
  private readonly grow: number[]
  /** 0..1 per study, how far it has left the shelf for being selected. */
  private readonly gone: number[]
  private readonly plankRow: number
  private readonly maxH: number
  private readonly lampCol: number
  private readonly lampRow = 2
  private readonly plantCol: number | null
  private external: number | null = null
  private selected: number | null = null
  private pointerAt: { col: number; row: number } | null = null
  private last = -1

  constructor(
    readonly cols: number,
    readonly rows: number,
    private readonly books: readonly ShelfBook[],
  ) {
    const n = cols * rows
    this.chars = new Array<string>(n).fill(' ')
    this.tags = new Uint8Array(n)
    this.lum = new Float32Array(n)
    this.grow = books.map(() => 0)
    this.gone = books.map(() => 0)

    // Plank three rows from the bottom: itself, its underside, the brackets.
    this.plankRow = rows - 3
    // Room above the tallest book for the lamp, the pull and the label.
    this.maxH = Math.max(6, this.plankRow - this.lampRow - 4)
    // Between the second and third study, so a label never lands on the shade.
    this.lampCol = Math.round(cols * 0.5)
    this.plantCol = cols >= 48 ? cols - 10 : null

    this.layout()

    const random = mulberry32(11)
    const count = Math.round(rows * 1.6)
    for (let i = 0; i < count; i++) {
      this.motes.push({
        // Spread over the cone, not the shelf: on a wide screen the rest
        // would sit outside the light and never show.
        x: this.lampCol + (random() - 0.5) * rows * 3.2,
        y: this.lampRow + 1 + random() * (this.plankRow - this.lampRow - 1),
        phase: random() * Math.PI * 2,
        drift: 0.15 + random() * 0.25,
      })
    }
  }

  /**
   * Fills the shelf left to right with seeded filler, dropping each study in
   * near its share of the width so they spread out whatever the grid.
   */
  private layout(): void {
    const random = mulberry32(7)
    const left = 2
    const right = (this.plantCol ?? this.cols - 1) - 1
    const span = right - left
    const n = this.books.length
    const studyAt = (i: number) =>
      Math.round(left + (span * (i + 0.5)) / n - STUDY_W / 2)
    let next = 0
    let x = left

    for (let guard = 0; guard < 400 && x < right; guard++) {
      const due = next < n ? studyAt(next) : Infinity

      if (next < n && x >= due - 1) {
        const book = this.books[next]!
        const h = Math.round(this.maxH * (0.86 + random() * 0.14))
        this.items.push({
          type: 'book',
          x,
          w: STUDY_W,
          h,
          tag: KIND_TAG[book.kind],
          texture: 0,
          study: next,
        })
        x += STUDY_W + (random() < 0.4 ? 1 : 0)
        next++
        continue
      }

      const room = Math.min(due, right) - x
      if (room < 3) {
        // Too narrow for a book: leave the gap, or stop at the end.
        if (due === Infinity) break
        x = due
        continue
      }

      if (room >= 7 && random() < 0.1) {
        const count = 2 + Math.floor(random() * 2)
        const widths = Array.from({ length: count }, () => 5 + Math.floor(random() * 3))
        const w = Math.min(room, Math.max(...widths))
        this.items.push({
          type: 'stack',
          x,
          widths: widths.map((width) => Math.min(width, w)),
          tag: widths.map(() => FILLER_TAGS[Math.floor(random() * FILLER_TAGS.length)]!),
        })
        x += w + 1
        continue
      }

      const w = Math.min(room, 3 + Math.floor(random() * 4))
      this.items.push({
        type: 'book',
        x,
        w,
        h: Math.round(this.maxH * (0.5 + random() * 0.4)),
        tag: FILLER_TAGS[Math.floor(random() * FILLER_TAGS.length)]!,
        texture: Math.floor(random() * 4),
        study: null,
      })
      x += w + (random() < 0.25 ? 1 : 0)
    }
  }

  /** Focus a study from outside (its tab), or clear it. */
  focus(index: number | null): void {
    this.external = index
  }

  /** The study lying open below the shelf, whose book is off it. */
  select(index: number | null): void {
    this.selected = index
    if (this.hovered === index) this.hovered = null
    // Before the first frame (a fresh grid, or the single reduced-motion
    // frame) there is nothing to animate from: start with it already gone.
    if (this.last < 0) this.gone.forEach((_, i) => (this.gone[i] = i === index ? 1 : 0))
  }

  pointer(point: BoxPoint | null): void {
    this.pointerAt = point
      ? { col: Math.floor(point.x * this.cols), row: Math.floor(point.y * this.rows) }
      : null
    this.hovered = this.hitTest()
  }

  /** A tap counts as hovering, so touch screens can pick a book too. */
  press(point: BoxPoint): void {
    this.pointer(point)
  }

  private hitTest(): number | null {
    const at = this.pointerAt
    if (!at || at.row > this.plankRow) return null
    for (const item of this.items) {
      if (item.type !== 'book' || item.study === null) continue
      if (item.study === this.selected) continue
      if (at.col < item.x || at.col >= item.x + item.w) continue
      const top = this.plankRow - 1 - item.h - PULL - 1
      if (at.row >= top) return item.study
    }
    return null
  }

  private put(row: number, col: number, char: string, tag: number, l: number) {
    if (row < 0 || row >= this.rows || col < 0 || col >= this.cols) return
    const k = row * this.cols + col
    this.chars[k] = char
    this.tags[k] = tag
    this.lum[k] = l
  }

  /** How much of the lamp reaches a cell, about 0.55 in the dark to 1.15. */
  private light(row: number, col: number, t: number): number {
    const dx = (col - this.lampCol) / Math.min(this.cols * 0.32, this.rows * 2.5)
    const dy = (row - this.lampRow) / (this.rows * 0.9)
    const flicker = 1 + 0.025 * Math.sin(t * 7.3) * Math.sin(t * 2.1)
    return (0.55 + 0.6 * Math.exp(-(dx * dx + dy * dy))) * flicker
  }

  render(t: number): void {
    const dt = this.last < 0 ? 0 : Math.min(Math.max(t - this.last, 0), 0.1)
    this.last = t
    const focused = this.hovered ?? this.external
    for (let i = 0; i < this.grow.length; i++) {
      const want = i === focused && i !== this.selected ? 1 : 0
      this.grow[i]! += (want - this.grow[i]!) * Math.min(1, dt * 9)
      const away = i === this.selected ? 1 : 0
      this.gone[i]! += (away - this.gone[i]!) * Math.min(1, dt * 5)
    }

    this.chars.fill(' ')
    this.lum.fill(0)

    this.drawLamp(t)
    this.drawDust(t)
    this.drawPlank(t)
    this.items.forEach((item, order) => {
      const drop = smooth((t - DROP_AT - order * DROP_GAP) / DROP_FOR)
      if (drop <= 0) return
      const fall = Math.round((1 - drop) * (this.plankRow + 2))
      if (item.type === 'stack') this.drawStack(item, fall, t)
      else this.drawBook(item, fall, t)
    })
    this.drawPlant(t)

    if (focused !== null && focused !== this.selected && this.grow[focused]! > 0.4) {
      this.drawLabel(focused)
    }
  }

  private drawLamp(t: number): void {
    const on = smooth(t / 0.4)
    if (on <= 0) return
    const c = this.lampCol
    for (let row = 0; row < this.lampRow; row++) this.put(row, c, '|', DIM, 0.6 * on)
    const shade = '/===\\'
    for (let i = 0; i < shade.length; i++) {
      this.put(this.lampRow, c - 2 + i, shade[i]!, WOOD_DARK, 0.9 * on)
    }
    this.put(this.lampRow + 1, c, 'o', LIGHT, (1.1 + 0.05 * Math.sin(t * 5)) * on)
  }

  /** Motes drifting in the light cone; books drawn later cover them. */
  private drawDust(t: number): void {
    const on = smooth((t - 0.3) / 0.8)
    if (on <= 0) return
    for (const mote of this.motes) {
      const col = Math.round(mote.x + Math.sin(t * mote.drift + mote.phase) * 2.5)
      const row = Math.round(mote.y + Math.sin(t * mote.drift * 0.7 + mote.phase * 1.7) * 1.5)
      const below = row - this.lampRow
      if (below < 1 || row >= this.plankRow) continue
      const reach = below * 1.4 + 1
      const inCone = 1 - Math.abs(col - this.lampCol) / reach
      if (inCone <= 0) continue
      const twinkle = 0.5 + 0.5 * Math.sin(t * 1.9 + mote.phase * 5)
      this.put(row, col, twinkle > 0.85 ? "'" : '.', LIGHT, (0.25 + 0.5 * inCone * twinkle) * on)
    }
  }

  private drawPlank(t: number): void {
    const drawn = smooth((t - PLANK_AT) / PLANK_FOR)
    if (drawn <= 0) return
    const end = Math.round(1 + (this.cols - 2) * drawn)
    for (let col = 1; col < end; col++) {
      const l = this.light(this.plankRow, col, t)
      this.put(this.plankRow, col, '=', WOOD, 0.75 * l)
      this.put(this.plankRow + 1, col, '-', WOOD_DARK, 0.6 * l)
    }
    for (const at of [0.12, 0.88]) {
      const col = Math.round(this.cols * at)
      if (col >= end) continue
      this.put(this.plankRow + 1, col, '|', WOOD_DARK, 0.8)
      this.put(this.plankRow + 1, col + 1, '\\', WOOD_DARK, 0.7)
      this.put(this.plankRow + 2, col, '|', WOOD_DARK, 0.7)
    }
  }

  private drawBook(item: Extract<Item, { type: 'book' }>, fall: number, t: number): void {
    const { x, w, h, tag, texture, study } = item
    const grow = study === null ? 0 : this.grow[study]!
    const gone = study === null ? 0 : this.gone[study]!

    // Off the shelf: a dotted outline where it stood, under the rising book.
    if (gone > 0.3) this.drawSlot(item, fall, gone)
    if (gone > 0.97) return

    const lift = Math.round(grow * PULL + gone * (PULL + 4))
    const bottom = this.plankRow - 1 - fall - lift
    const cap = bottom - h
    const boost = (study === null ? 0.62 : 0.85 + 0.3 * grow) * (1 - gone)
    const light = (row: number, col: number) => this.light(row, col, t) * boost

    for (let col = x + 1; col < x + w - 1; col++) this.put(cap, col, '_', tag, light(cap, col))

    for (let row = cap + 1; row <= bottom; row++) {
      this.put(row, x, '|', tag, light(row, x))
      this.put(row, x + w - 1, '|', tag, light(row, x + w - 1))
      for (let col = x + 1; col < x + w - 1; col++) {
        // Blank face cells are still written, so the book hides the dust.
        const char = this.face(row - cap, h, col - x, w, texture, study !== null)
        this.put(row, col, char, tag, char === ' ' ? 0 : light(row, col) * 0.85)
      }
    }

    if (study === null) return
    const book = this.books[study]!

    // The short title, down the middle of the face.
    const mid = x + Math.floor(w / 2)
    const room = Math.max(0, h - 3)
    const spine = book.spine.toUpperCase().slice(0, room)
    const start = cap + 2 + Math.floor((room - spine.length) / 2)
    for (let i = 0; i < spine.length; i++) {
      this.put(start + i, mid, spine[i]!, grow > 0.3 ? LABEL : tag, 0.95 + 0.25 * grow)
    }

    // Still being read: a bookmark out of the top, swaying a little.
    if (book.inProgress) {
      const col = x + w - 2
      this.put(cap - 1, col, '|', tag, 0.9)
      this.put(cap - 2, col + (Math.sin(t * 1.4) > 0.6 ? 1 : 0), '/', tag, 0.8)
    }
  }

  private drawSlot(item: Extract<Item, { type: 'book' }>, fall: number, gone: number): void {
    const { x, w, h } = item
    const bottom = this.plankRow - 1 - fall
    const cap = bottom - h
    const l = 0.45 * smooth((gone - 0.3) / 0.5)
    for (let row = cap; row <= bottom; row++) {
      const dot = (row - cap) % 2 === 0 ? ':' : ' '
      if (row > cap) {
        this.put(row, x, dot, DIM, l)
        this.put(row, x + w - 1, dot, DIM, l)
      }
    }
    for (let col = x + 1; col < x + w - 1; col++) {
      this.put(cap, col, '.', DIM, l)
      this.put(bottom, col, '.', DIM, l)
    }
  }

  /** What a cell on a spine's face shows, `r` rows down and `c` across. */
  private face(r: number, h: number, c: number, w: number, texture: number, study: boolean): string {
    if (r === h) return '_'
    // Studies get bands top and bottom; their title goes between.
    if (study) return r === 1 || r === h - 1 ? '=' : ' '
    switch (texture) {
      case 1:
        return r === 1 || r === h - 1 ? '=' : ' '
      case 2:
        return c === Math.floor(w / 2) && r > 2 && r < h - 2 && r % 2 === 0 ? '.' : ' '
      case 3:
        return r >= 3 && r <= 4 && c > 0 && c < w - 1 ? '-' : ' '
      default:
        return ' '
    }
  }

  private drawStack(item: Extract<Item, { type: 'stack' }>, fall: number, t: number): void {
    item.widths.forEach((w, i) => {
      const row = this.plankRow - 1 - i - fall
      const tag = item.tag[i]!
      for (let c = 0; c < w; c++) {
        const char = c === 0 ? '[' : c === w - 1 ? ']' : '='
        this.put(row, item.x + c, char, tag, this.light(row, item.x + c, t) * 0.5)
      }
    })
  }

  private drawPlant(t: number): void {
    if (this.plantCol === null) return
    const on = smooth((t - DROP_AT - this.items.length * DROP_GAP) / 0.5)
    if (on <= 0) return
    const base = this.plankRow - 1
    const sway = Math.sin(t * 0.8)
    const shift = sway > 0.45 ? 1 : sway < -0.45 ? -1 : 0
    const rows: [string, number, number][] = [
      ['\\ | /', LEAF, shift],
      [' \\|/ ', LEAF, 0],
      ['[___]', POT, 0],
      [' \\_/ ', POT, 0],
    ]
    rows.forEach(([text, tag, offset], i) => {
      const row = base - (rows.length - 1 - i)
      for (let c = 0; c < text.length; c++) {
        if (text[c] === ' ') continue
        const col = this.plantCol! + 1 + c + offset
        this.put(row, col, text[c]!, tag, this.light(row, col, t) * 0.85 * on)
      }
    })
  }

  private drawLabel(index: number): void {
    const item = this.items.find((it) => it.type === 'book' && it.study === index)
    const book = this.books[index]
    if (!item || item.type !== 'book' || !book) return
    const bottom = this.plankRow - 1 - Math.round(this.grow[index]! * PULL)
    let row = bottom - item.h - 2
    if (book.inProgress) row -= 1
    row = Math.max(0, row)

    const limit = this.cols - 2
    const name = book.name.length > limit - 2 ? `${book.name.slice(0, limit - 3)}…` : book.name
    const text = ` ${name} `
    const centre = item.x + item.w / 2
    const start = Math.max(0, Math.min(Math.round(centre - text.length / 2), this.cols - text.length))
    // The label clears what is behind it, so it reads over the lamp and dust.
    for (let c = 0; c < text.length; c++) {
      this.put(row, start + c, text[c]!, LABEL, text[c] === ' ' ? 0 : 1.15)
    }
  }
}
