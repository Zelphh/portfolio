/**
 * The two case-study animations: an Excel export streamed in Rust against
 * the buffered Python one, and a release tool bumping a version as commits
 * cross the release line. Both are drawn as text into a cell grid that
 * `AsciiCanvas` paints, like the other field art.
 */

import type { CellField, Rgb } from './field'

/** Colour tags shared by both scenes. */
const DIM = 0
const TEXT = 1
const ACCENT = 2
const WARM = 3
const MOSS = 4

export const CASE_COLORS: readonly Rgb[] = [
  [124, 128, 115], // dim lines
  [190, 193, 181], // text
  [231, 231, 74], // accent: rust, features
  [201, 116, 74], // warm: python, breaking changes
  [143, 160, 114], // moss: fixes, notes
]

/** Base class: a grid that is cleared each frame and written as text. */
abstract class TextScene implements CellField {
  readonly chars: string[]
  readonly tags: Uint8Array
  readonly lum: Float32Array

  constructor(
    readonly cols: number,
    readonly rows: number,
  ) {
    this.chars = new Array<string>(cols * rows).fill(' ')
    this.tags = new Uint8Array(cols * rows)
    this.lum = new Float32Array(cols * rows)
  }

  abstract render(t: number): void

  protected clear() {
    this.chars.fill(' ')
  }

  protected put(x: number, y: number, char: string, tag: number, lum = 1) {
    x = Math.round(x)
    if (x < 0 || y < 0 || x >= this.cols || y >= this.rows) return
    const k = y * this.cols + x
    this.chars[k] = char
    this.tags[k] = tag
    this.lum[k] = lum
  }

  protected text(x: number, y: number, s: string, tag: number, lum = 1) {
    for (let i = 0; i < s.length; i++) {
      if (s[i] !== ' ') this.put(x + i, y, s[i]!, tag, lum)
    }
  }
}

const clamp01 = (x: number) => (x < 0 ? 0 : x > 1 ? 1 : x)

// ─── Streaming export ────────────────────────────────────────────────────

/**
 * Rust never sits idle: one export takes `RUST_DONE`, the ✓ shows for
 * `RUST_PAUSE`, and the next one starts. The loop is three Rust exports
 * long, so Python's single export restarts in step with them.
 */
const RUST_DONE = 2.8
const RUST_PAUSE = 0.9
const RUST_RUN = RUST_DONE + RUST_PAUSE
const STREAM_CYCLE = RUST_RUN * 3
const PY_BUFFERED = 5.6
const PY_DONE = 8.6

/** Rows the scene needs; the canvas sizes its font to fit them. */
export const STREAM_ROWS = 17
/** A frame with the Python buffer full and Rust on its second export. */
export const STREAM_STILL = 5.4

const DB = ['.---.', '|===|', '|===|', "'---'"]
const FILE_W = 7
const FILE_FILL_ROWS = 4
const METER_W = 12
const BUFFER_W = 13

/**
 * Two lanes, same job. Python reads every row into a RAM buffer and writes
 * the file only once the buffer is full; Rust streams each row straight
 * through. A memory meter on each lane shows what that costs.
 */
export class StreamField extends TextScene {
  render(t: number) {
    this.clear()
    const phase = t % STREAM_CYCLE
    this.lane(1, 'python', phase, false)
    this.lane(9, 'rust', phase, true)
  }

  private lane(top: number, name: string, phase: number, streaming: boolean) {
    const { cols } = this
    const tag = streaming ? ACCENT : WARM
    const fileX = cols - FILE_W - 1
    const pipeY = top + 3
    const pipeFrom = 1 + DB[0]!.length + 1
    const pipeTo = fileX - 2

    // Label and memory meter.
    this.text(1, top, name, tag)
    let memory: number
    let fileFill: number
    let done: boolean
    // Exports finished so far this loop, printed beside Rust's file.
    let finished = 0

    if (streaming) {
      const local = phase % RUST_RUN
      fileFill = clamp01(local / RUST_DONE)
      done = local >= RUST_DONE
      finished = Math.floor(phase / RUST_RUN) + (done ? 1 : 0)
      memory = done ? 0 : 1 / METER_W
    } else {
      const buffered = clamp01(phase / PY_BUFFERED)
      const written = clamp01((phase - PY_BUFFERED) / (PY_DONE - PY_BUFFERED))
      fileFill = written
      done = phase >= PY_DONE
      memory = buffered * (1 - written)
    }

    const mb = streaming
      ? done
        ? '~5 MB'
        : '~9 MB'
      : `~${Math.round(78 + (654 - 78) * memory)} MB`
    const meterX = Math.max(name.length + 3, cols - METER_W - mb.length - 7)
    this.text(meterX, top, 'mem', DIM)
    const cells = Math.max(memory > 0 ? 1 : 0, Math.round(memory * METER_W))
    for (let i = 0; i < METER_W; i++) {
      this.put(meterX + 4 + i, top, i < cells ? '█' : '░', i < cells ? tag : DIM, i < cells ? 1 : 0.55)
    }
    this.text(meterX + 5 + METER_W, top, mb, TEXT, 0.9)

    // Database.
    DB.forEach((line, i) => this.text(1, top + 2 + i, line, DIM, 0.9))

    // File, filling row by row.
    this.text(fileX, top + 1, '┌xlsx─┐', DIM, 0.9)
    const fillCells = Math.round(fileFill * FILE_FILL_ROWS * (FILE_W - 2))
    for (let r = 0; r < FILE_FILL_ROWS; r++) {
      this.put(fileX, top + 2 + r, '│', DIM, 0.9)
      this.put(fileX + FILE_W - 1, top + 2 + r, '│', DIM, 0.9)
      for (let c = 0; c < FILE_W - 2; c++) {
        const k = r * (FILE_W - 2) + c
        if (k < fillCells) this.put(fileX + 1 + c, top + 2 + r, '▤', tag, 0.85)
      }
    }
    this.text(fileX, top + 2 + FILE_FILL_ROWS, '└─────┘', DIM, 0.9)
    if (streaming && finished > 0) {
      const tally = `✓ ×${finished}`
      this.text(fileX + FILE_W - tally.length, top + 2 + FILE_FILL_ROWS + 1, tally, MOSS, done ? 1.2 : 0.8)
    } else if (done) {
      this.text(fileX + FILE_W - 1, top + 2 + FILE_FILL_ROWS + 1, '✓', MOSS)
    }

    if (streaming) {
      this.pipe(pipeFrom, pipeTo, pipeY, phase, !done, tag)
      return
    }

    // Python: DB → buffer, then buffer → file.
    const bufX = Math.round((pipeFrom + pipeTo) / 2 - BUFFER_W / 2)
    const filling = phase < PY_BUFFERED
    const writing = !filling && !done
    this.pipe(pipeFrom, bufX - 1, pipeY, phase, filling, tag)
    this.pipe(bufX + BUFFER_W + 1, pipeTo, pipeY, phase, writing, tag)

    this.text(bufX, pipeY - 1, '┌ram' + '─'.repeat(BUFFER_W - 5) + '┐', DIM, 0.9)
    this.put(bufX, pipeY, '│', DIM, 0.9)
    this.put(bufX + BUFFER_W - 1, pipeY, '│', DIM, 0.9)
    this.text(bufX, pipeY + 1, '└' + '─'.repeat(BUFFER_W - 2) + '┘', DIM, 0.9)
    const inside = BUFFER_W - 2
    const held = Math.round(memory * inside)
    for (let i = 0; i < held; i++) {
      // A full buffer pulses: the visible cost of holding everything.
      const pulse = memory > 0.95 ? 0.85 + 0.25 * Math.sin(phase * 9) : 1
      this.put(bufX + 1 + i, pipeY, '█', tag, pulse)
    }
  }

  /** A dotted run with packets travelling along it while `active`. */
  private pipe(from: number, to: number, y: number, phase: number, active: boolean, tag: number) {
    const length = to - from
    if (length <= 0) return
    for (let x = from; x <= to; x++) this.put(x, y, '·', DIM, 0.6)
    this.put(to, y, '›', DIM, 0.9)
    if (!active) return
    const gap = 4
    const offset = (phase * 14) % gap
    for (let p = offset; p < length; p += gap) this.put(from + p, y, '■', tag)
  }
}

// ─── Release automation ─────────────────────────────────────────────────

/** Commit types in the order they arrive, looping. */
const COMMITS = [
  'feat', 'fix', 'chore', 'fix', 'feat', 'docs', 'fix', 'fix',
  'feat', 'chore', 'fix', 'feat', 'docs', 'fix', 'feat', 'feat!',
] as const
type CommitType = (typeof COMMITS)[number]

const START: readonly [number, number, number] = [1, 4, 2]
/** Columns between commits, and how fast they slide left. */
const COMMIT_GAP = 11
const COMMIT_SPEED = 7

export const RELEASE_ROWS = 16
/** A frame just after a minor bump, with commits on both sides. */
export const RELEASE_STILL = 9.3

/** Blank columns between digits, so `1.5.1` does not run together. */
const GLYPH_GAP = 2

const GLYPHS: Readonly<Record<string, readonly string[]>> = {
  '0': ['███', '█ █', '█ █', '█ █', '███'],
  '1': [' █ ', '██ ', ' █ ', ' █ ', '███'],
  '2': ['███', '  █', '███', '█  ', '███'],
  '3': ['███', '  █', '███', '  █', '███'],
  '4': ['█ █', '█ █', '███', '  █', '  █'],
  '5': ['███', '█  ', '███', '  █', '███'],
  '6': ['███', '█  ', '███', '█ █', '███'],
  '7': ['███', '  █', ' █ ', ' █ ', ' █ '],
  '8': ['███', '█ █', '███', '█ █', '███'],
  '9': ['███', '█ █', '███', '  █', '███'],
  '.': [' ', ' ', ' ', ' ', '█'],
  v: ['   ', '   ', '█ █', '█ █', ' █ '],
}

function bump(version: [number, number, number], type: CommitType): string | null {
  if (type === 'feat!') {
    version[0]++
    version[1] = 0
    version[2] = 0
    return 'major'
  }
  if (type === 'feat') {
    version[1]++
    version[2] = 0
    return 'minor'
  }
  if (type === 'fix') {
    version[2]++
    return 'patch'
  }
  return null
}

const typeTag = (type: CommitType) =>
  type === 'feat' ? ACCENT : type === 'fix' ? MOSS : type === 'feat!' ? WARM : DIM

/**
 * Commits slide in from the right and cross a release line in the middle.
 * Each one that crosses bumps the big version above by its Conventional
 * Commits type: `feat` minor, `fix` patch, `feat!` major, the rest nothing.
 */
export class ReleaseField extends TextScene {
  render(t: number) {
    this.clear()
    const { cols } = this
    const gate = Math.floor(cols / 2)
    const lineY = 11

    // Commit i sits at `gate + (i + 1) * GAP - travelled` and has crossed
    // once that is at or left of the gate.
    const travelled = t * COMMIT_SPEED
    const crossed = Math.max(0, Math.floor(travelled / COMMIT_GAP))

    const version: [number, number, number] = [...START]
    let last: string | null = null
    for (let i = 0; i < crossed; i++) {
      last = bump(version, COMMITS[i % COMMITS.length]!) ?? last
    }
    const lastType = crossed > 0 ? COMMITS[(crossed - 1) % COMMITS.length]! : null
    const since = travelled / COMMIT_SPEED - (crossed * COMMIT_GAP) / COMMIT_SPEED
    const flash = lastType && lastType !== 'chore' && lastType !== 'docs' ? Math.max(0, 1 - since / 0.7) : 0

    // Big version number.
    const label = `v${version.join('.')}`
    const glyphs = [...label].map((ch) => GLYPHS[ch]!)
    const width = glyphs.reduce((w, g) => w + g[0]!.length + GLYPH_GAP, -GLYPH_GAP)
    let x = Math.round(gate - width / 2)
    for (const glyph of glyphs) {
      glyph.forEach((row, r) => this.text(x, 1 + r, row, TEXT, 0.8 + flash * 0.45))
      x += glyph[0]!.length + GLYPH_GAP
    }

    // What the last commit did to it.
    if (lastType) {
      const shown = last && flash > 0 ? `↑ ${last} · ${lastType}` : lastType
      this.text(Math.round(gate - shown.length / 2), 7, shown, flash > 0 ? typeTag(lastType) : DIM, 0.6 + flash * 0.6)
    }

    // The commit line and the release gate.
    for (let cx = 1; cx < cols - 1; cx++) this.put(cx, lineY, '─', DIM, 0.55)
    this.put(gate, lineY - 1, '│', MOSS, 0.8)
    this.put(gate, lineY, '┼', MOSS, 1)
    this.put(gate, lineY + 1, '│', MOSS, 0.8)
    this.text(gate - 3, lineY + 3, 'release', MOSS, 0.75)

    const first = Math.max(0, crossed - Math.ceil(gate / COMMIT_GAP) - 1)
    const lastVisible = crossed + Math.ceil(cols / COMMIT_GAP) + 1
    for (let i = first; i <= lastVisible; i++) {
      const cx = gate + (i + 1) * COMMIT_GAP - travelled
      if (cx < 1 || cx >= cols - 1) continue
      const type = COMMITS[i % COMMITS.length]!
      const released = i < crossed
      const lum = released ? 0.55 : 1
      this.put(cx, lineY, released ? '○' : '●', typeTag(type), lum)
      // Label sits under its commit, kept off the gate's own label.
      this.text(cx - Math.floor(type.length / 2), lineY + 1, type, typeTag(type), lum * 0.9)
    }
  }
}
