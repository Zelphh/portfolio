/**
 * The case-study animations: an Excel export streamed in Rust against the
 * buffered Python one, an MCP server turning a prompt into finished work,
 * and the company website's hero. All are drawn as text into a cell grid
 * that `AsciiCanvas` paints, like the other field art.
 */

import type { CellField, Rgb } from './field'

/** Colour tags shared by the scenes. */
const DIM = 0
const TEXT = 1
const ACCENT = 2
const WARM = 3
const MOSS = 4

export const CASE_COLORS: readonly Rgb[] = [
  [124, 128, 115], // dim lines
  [190, 193, 181], // text
  [231, 231, 74], // accent: rust, calls
  [201, 116, 74], // warm: python
  [143, 160, 114], // moss: done, notes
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

// ─── MCP server ─────────────────────────────────────────────────────────

/**
 * Words the MCP scene prints, in the language of the page. What the server
 * can do is confidential: nothing here may name or hint at a feature.
 */
export interface McpCopy {
  readonly tools: string
  readonly platform: string
  readonly done: string
}

export const MCP_COPY: Readonly<Record<'pt' | 'en', McpCopy>> = {
  pt: { tools: '81 ferramentas', platform: 'plataforma', done: 'pronto' },
  en: { tools: '81 tools', platform: 'platform', done: 'done' },
}

/** Requests as redacted words: only their shape shows, never a text. */
const REQUESTS = ['▒▒▒▒▒ ▒▒ ▒▒▒▒▒▒ ▒▒▒▒', '▒▒▒▒▒▒▒▒ ▒▒ ▒▒▒▒▒ ▒▒ ▒▒▒▒', '▒▒▒▒▒▒ ▒ ▒▒▒▒▒▒ ▒▒ ▒▒▒▒'] as const

/** One dot per tool: 27 × 3 = 81. */
const TOOL_COLS = 27
const TOOL_ROWS = 3
/** Tools each request calls, in order, as [column, row]. */
const CALLS: readonly (readonly (readonly [number, number])[])[] = [
  [[4, 1], [13, 0], [21, 2]],
  [[18, 0], [8, 2], [15, 1]],
  [[23, 1], [11, 2], [6, 0]],
]

/** Seconds into a request at which each step starts. */
const ASK_TYPED = 1.3
const TOOLS_AT = 1.7
const CALLS_AT = 2.3
const CALL_TIME = 0.4
const CALLS_DONE = CALLS_AT + 3 * CALL_TIME
const ANSWER_AT = CALLS_DONE + 0.35
const REQUEST_TIME = 5.8

const PROMPT_TOP = 0
const TOOLS_TOP = 5
const PLATFORM_TOP = 12
export const MCP_ROWS = 15
/** The first request answered, its three tools still lit. */
export const MCP_STILL = ANSWER_AT + 0.9

/**
 * One prompt doing the manual work: a request is typed, drops into the
 * server, a scan crosses its 81 tools, three of them are called in turn,
 * and the platform answers with the job done.
 */
export class McpField extends TextScene {
  constructor(
    cols: number,
    rows: number,
    private readonly copy: McpCopy,
  ) {
    super(cols, rows)
  }

  render(t: number) {
    this.clear()
    const { cols, copy } = this
    const cx = Math.floor(cols / 2)
    const n = Math.floor(t / REQUEST_TIME)
    const local = t - n * REQUEST_TIME
    const request = REQUESTS[n % REQUESTS.length]!

    // Dots spread out when there is room; the boxes follow their width.
    const step = cols >= TOOL_COLS * 2 + 5 ? 2 : 1
    const gridW = (TOOL_COLS - 1) * step + 1
    const inner = Math.min(gridW + 4, cols - 2)
    const x = cx - Math.floor((inner + 2) / 2)
    const gridX = x + 1 + Math.floor((inner - gridW) / 2)

    // The prompt, typed with a cursor that blinks once it is sent.
    const sent = local >= ASK_TYPED
    this.box(x, PROMPT_TOP, inner, 1, 'prompt', '', sent ? DIM : TEXT, sent ? 0.6 : 0.9)
    const typed = Math.round(clamp01(local / (ASK_TYPED - 0.2)) * request.length)
    this.put(x + 2, PROMPT_TOP + 1, '>', ACCENT)
    this.text(x + 4, PROMPT_TOP + 1, request.slice(0, typed), TEXT, sent ? 0.5 : 0.7)
    if (!sent || local % 1 < 0.5) this.put(x + 4 + typed, PROMPT_TOP + 1, '█', ACCENT, 0.8)

    // The server and its tools.
    const working = local >= TOOLS_AT && local < CALLS_DONE
    this.box(x, TOOLS_TOP, inner, TOOL_ROWS, 'mcp · rust', copy.tools, working ? ACCENT : DIM, working ? 0.9 : 0.6)
    this.tools(gridX, step, local, CALLS[n % CALLS.length]!)

    // The platform. The last answer stays, dimmed, until the next one lands.
    const since = local - ANSWER_AT
    const answered = since >= 0
    const flash = answered ? Math.max(0, 1 - since / 0.7) : 0
    this.box(x, PLATFORM_TOP, inner, 1, copy.platform, '', flash > 0 ? MOSS : DIM, 0.6 + flash * 0.6)
    if (answered || n > 0) {
      const length = answered ? Math.floor(since * 40) : copy.done.length
      this.put(x + 2, PLATFORM_TOP + 1, '✓', MOSS, answered ? 1 + flash * 0.25 : 0.5)
      this.text(x + 4, PLATFORM_TOP + 1, copy.done.slice(0, length), answered ? TEXT : DIM, answered ? 1.1 : 0.6)
    } else {
      this.text(x + 2, PLATFORM_TOP + 1, '···', DIM, 0.5)
    }

    // What travels between the boxes: the request down, then the calls.
    this.wire(cx, PROMPT_TOP + 3, TOOLS_TOP - 1, (local - ASK_TYPED) / (TOOLS_AT - ASK_TYPED), TEXT)
    this.wire(cx, TOOLS_TOP + TOOL_ROWS + 2, PLATFORM_TOP - 1, (local - CALLS_DONE) / (ANSWER_AT - CALLS_DONE), ACCENT)
  }

  /** The 81 dots: a scan runs across them, then the called ones light up. */
  private tools(x: number, step: number, local: number, calls: (typeof CALLS)[number]) {
    const scan = ((local - TOOLS_AT) / (CALLS_AT - TOOLS_AT)) * (TOOL_COLS + 4) - 2
    const fade = 1 - clamp01((local - (REQUEST_TIME - 0.6)) / 0.6)
    for (let r = 0; r < TOOL_ROWS; r++) {
      for (let c = 0; c < TOOL_COLS; c++) {
        const near = Math.max(0, 1 - Math.abs(c - scan) / 2.5)
        this.put(x + c * step, TOOLS_TOP + 1 + r, near > 0.4 ? '▪' : '·', near > 0 ? TEXT : DIM, 0.6 + near * 0.5)
      }
    }
    calls.forEach(([c, r], i) => {
      const age = local - CALLS_AT - i * CALL_TIME
      if (age < 0) return
      const pop = Math.max(0, 1 - age / CALL_TIME)
      const y = TOOLS_TOP + 1 + r
      this.put(x + c * step, y, '■', ACCENT, (0.8 + pop * 0.45) * fade)
      // Brackets hold the tool only while its call runs.
      if (pop > 0) {
        this.put(x + c * step - 1, y, '[', ACCENT, 0.5 + pop * 0.6)
        this.put(x + c * step + 1, y, ']', ACCENT, 0.5 + pop * 0.6)
      }
    })
  }

  /** A box `inner` wide with a name on its top edge and a note on the right. */
  private box(x: number, top: number, inner: number, height: number, name: string, note: string, tag: number, lum: number) {
    this.text(x, top, `┌${'─'.repeat(inner)}┐`, tag, lum)
    this.label(x + 2, top, name, TEXT)
    if (note) this.label(x + inner - note.length - 2, top, note, ACCENT)
    for (let r = 1; r <= height; r++) {
      this.put(x, top + r, '│', tag, lum)
      this.put(x + inner + 1, top + r, '│', tag, lum)
    }
    this.text(x, top + height + 1, `└${'─'.repeat(inner)}┘`, tag, lum)
  }

  /** Text on a box's edge, with the line cleared a column on each side. */
  private label(x: number, y: number, s: string, tag: number) {
    for (let i = 0; i < s.length + 2; i++) this.put(x + i, y, ' ', DIM)
    this.text(x + 1, y, s, tag, 0.9)
  }

  /** A short vertical line; `at` 0–1 is where a packet is along it. */
  private wire(x: number, from: number, to: number, at: number, tag: number) {
    for (let y = from; y <= to; y++) this.put(x, y, '│', DIM, 0.45)
    if (at < 0 || at >= 1) return
    this.put(x, from + Math.floor(at * (to - from + 1)), '●', tag, 1.2)
  }
}

// ─── Company website ────────────────────────────────────────────────────

/**
 * Words the pipeline scene prints. The rest of the art is language-free,
 * but these name the steps and the alerts, so they follow the page.
 */
export interface PipelineCopy {
  readonly steps: readonly [string, string, string]
  readonly title: string
  readonly alerts: readonly string[]
}

export const PIPELINE_COPY: Readonly<Record<'pt' | 'en', PipelineCopy>> = {
  pt: {
    steps: ['01 agregar', '02 tratar', '03 predizer'],
    title: 'previsão',
    alerts: ['UTI · 96% de ocupação amanhã', 'estoque · 9 itens com perda', 'custos · +14% no próximo mês'],
  },
  en: {
    steps: ['01 aggregate', '02 clean', '03 predict'],
    title: 'forecast',
    alerts: ['ICU · 96% occupancy tomorrow', 'stock · 9 items with losses', 'costs · +14% next month'],
  },
}

/** Loose hospital data, as it floats over the site's hero. */
const FRAGMENTS = [
  { label: 'SpO₂ 97%', sym: '∿', tag: MOSS },
  { label: 'pedido #7731', sym: '▪', tag: WARM },
  { label: 'TUSS 4.07.01', sym: '▪', tag: TEXT },
  { label: 'ticket R$ 8,1k', sym: '$', tag: ACCENT },
  { label: 'FC 72 bpm', sym: '∿', tag: MOSS },
  { label: 'lote 22-114', sym: '▪', tag: DIM },
  { label: 'espera 18 min', sym: '▪', tag: WARM },
  { label: '0x6A0E', sym: '0', tag: DIM },
] as const

const SPARK = '▁▂▃▄▅▆▇█'

/** A packet sets off every `PACKET_EVERY` seconds, forever. */
const PACKET_EVERY = 2
/** Seconds to slide from the edge to the centre, to fall a row, to be worked on. */
const SLIDE = 0.8
const ROW_TIME = 0.09
const PAUSE = 0.38

export const PIPELINE_ROWS = 18
const PLATE_TOPS = [3, 7, 11] as const
const BOX_TOP = 15
/** Rows a packet stops on: each plate's content, then the alert box. */
const STOPS = [PLATE_TOPS[0] + 1, PLATE_TOPS[1] + 1, PLATE_TOPS[2] + 1, BOX_TOP + 1] as const
/** Seconds from a packet's start until it reaches the alert box. */
const ARRIVE = SLIDE + (STOPS[3] - 1) * ROW_TIME + 3 * PAUSE
/** First alert fully typed, with the next packet on its way down. */
export const PIPELINE_STILL = ARRIVE + 1.4

/** What a packet looks like after each plate. */
const STAGE_LOOK = [
  { sym: '▪', tag: TEXT },
  { sym: '▤', tag: MOSS },
  { sym: '●', tag: ACCENT },
] as const

/** Deterministic scatter, so a packet always lands in the same spot. */
const hash = (n: number) => {
  const x = Math.sin(n * 127.1 + 311.7) * 43758.5453
  return x - Math.floor(x)
}

interface Packet {
  readonly i: number
  /** Seconds since it set off. */
  readonly age: number
}

/**
 * Where a packet is at `age`: sliding in on the top rows, falling, or held
 * in plate `stop` (0–2), or done. `held` is 0–1 through the pause.
 */
function locate(age: number, fromRow: number) {
  if (age < SLIDE) return { kind: 'slide' as const, slide: age / SLIDE }
  let left = age - SLIDE
  let row = fromRow
  for (let stop = 0; stop < STOPS.length; stop++) {
    const fall = (STOPS[stop]! - row) * ROW_TIME
    if (left < fall) return { kind: 'fall' as const, y: row + Math.floor(left / ROW_TIME), stage: stop - 1 }
    left -= fall
    row = STOPS[stop]!
    if (stop === STOPS.length - 1) return { kind: 'done' as const, since: left }
    if (left < PAUSE) return { kind: 'held' as const, stop, held: left / PAUSE }
    left -= PAUSE
  }
  return { kind: 'done' as const, since: left }
}

/**
 * The site's hero told in text, all down the middle: loose hospital data
 * slides in from the edges, drops through three stacked plates that each
 * work on it (aggregate, clean, predict) and comes out as an alert.
 */
export class PipelineField extends TextScene {
  constructor(
    cols: number,
    rows: number,
    private readonly copy: PipelineCopy,
  ) {
    super(cols, rows)
  }

  render(t: number) {
    this.clear()
    const { cols, copy } = this
    const cx = Math.floor(cols / 2)

    // Plates as wide as the labels on both sides allow, odd so they centre.
    let steps: readonly string[] = copy.steps
    let labelW = Math.max(...steps.map((x) => x.length))
    let w = Math.min(31, cols - 2 * (labelW + 5))
    if (w < 11) {
      steps = steps.map((x) => x.slice(0, 2))
      labelW = 2
      w = Math.min(31, cols - 2 * (labelW + 5))
    }
    w = Math.max(7, w - (w % 2 === 0 ? 1 : 0))
    const half = (w - 1) / 2
    const x0 = cx - 2 - half

    const packets: Packet[] = []
    const newest = Math.floor(t / PACKET_EVERY)
    for (let i = newest; i >= 0 && t - i * PACKET_EVERY < ARRIVE + 0.1; i--) {
      packets.push({ i, age: t - i * PACKET_EVERY })
    }

    // How hard each plate is working right now: a ripple from the centre.
    const ripple: (number | null)[] = [null, null, null]
    for (const p of packets) {
      const at = locate(p.age, p.i % 2)
      if (at.kind === 'held') ripple[at.stop] = at.held
    }

    PLATE_TOPS.forEach((top, k) => {
      const busy = ripple[k] !== null
      this.text(x0 - 1 - steps[k]!.length, top + 1, steps[k]!, busy ? ACCENT : DIM, busy ? 1 : 0.7)
      this.plate(x0, top, w, busy)
    })
    this.plateContent(x0, w, half, t, ripple)

    // The line from the last plate to the alert.
    this.put(cx, BOX_TOP - 1, '│', DIM, 0.45)

    for (const p of packets) this.packet(p, cx)

    this.alert(cx, t)
  }

  /** A slab in perspective: one row deep, skewed a column a row. */
  private plate(x: number, top: number, w: number, busy: boolean) {
    const tag = busy ? TEXT : DIM
    const lum = busy ? 0.95 : 0.55
    this.text(x + 2, top, '_'.repeat(w), tag, lum)
    this.put(x + 1, top + 1, '/', tag, lum)
    this.put(x + 2 + w, top + 1, '/', tag, lum)
    this.put(x, top + 2, '/', tag, lum)
    this.text(x + 1, top + 2, '_'.repeat(w), tag, lum)
    this.put(x + w + 1, top + 2, '/', tag, lum)
  }

  /**
   * What each plate holds: loose bits on the first, cells on the second,
   * a live curve on the third. A packet being worked on sends a wave out
   * from the centre that lights them up.
   */
  private plateContent(x0: number, w: number, half: number, t: number, ripple: (number | null)[]) {
    PLATE_TOPS.forEach((top, k) => {
      const y = top + 1
      const wave = ripple[k] ?? null
      for (let c = 0; c < w; c++) {
        const d = Math.abs(c - half)
        const boost = wave === null ? 0 : Math.max(0, 1 - Math.abs(d - wave * (half + 2)) / 2) * (1.1 - wave * 0.5)
        let ch = '·'
        let tag = DIM
        let lum = 0.3
        if (k === 0) {
          // A few bits drift through; which ones changes over time.
          const slot = Math.floor(t * 0.7 + hash(c) * 9)
          if (hash(c * 7 + slot) > 0.72) {
            const frag = FRAGMENTS[Math.floor(hash(c + slot * 3) * FRAGMENTS.length)]!
            ch = frag.sym
            tag = frag.tag
            lum = 0.45
          }
        } else if (k === 1) {
          if (c % 2 === 0) {
            ch = '▤'
            tag = MOSS
            lum = 0.45
          }
        } else {
          const u = c + t * 3
          const v = clamp01(0.5 + 0.28 * Math.sin(u * 0.45) + 0.16 * Math.sin(u * 0.17 + 1))
          ch = SPARK[Math.min(7, Math.floor(v * 8))]!
          const ahead = c > w * 0.7
          tag = ahead ? ACCENT : TEXT
          lum = ahead ? 0.6 : 0.45
        }
        if (boost > 0) {
          lum = Math.min(1.25, lum + boost * 0.8)
          if (ch === '·') tag = TEXT
        }
        this.put(x0 + 2 + c, y, ch, tag, lum)
      }
    })
  }

  /** One packet: a label sliding in, then a glyph dropping down the middle. */
  private packet(p: Packet, cx: number) {
    const frag = FRAGMENTS[p.i % FRAGMENTS.length]!
    const fromRow = p.i % 2
    const at = locate(p.age, fromRow)
    if (at.kind === 'done') return

    if (at.kind === 'slide') {
      // From one edge or the other, the label's centre moves to the middle.
      const len = frag.label.length
      const ease = 1 - (1 - at.slide) ** 3
      const start = p.i % 2 === 0 ? 1 : this.cols - 1 - len
      const end = cx - Math.floor(len / 2)
      const x = Math.round(start + (end - start) * ease)
      if (at.slide < 0.8) {
        this.text(x, fromRow, frag.label, frag.tag, Math.min(1, at.slide * 4) * 0.9)
      } else {
        // The label folds into its glyph just before it drops.
        this.put(cx, fromRow, frag.sym, frag.tag, 1.1)
      }
      return
    }

    const stage = at.kind === 'held' ? at.stop : at.stage
    const look = stage < 0 ? frag : STAGE_LOOK[stage]!
    const y = at.kind === 'held' ? STOPS[at.stop]! : at.y
    this.put(cx, y, look.sym, look.tag, 1.2)
  }

  /** The alert box under the plates; each packet that arrives writes a new one. */
  private alert(cx: number, t: number) {
    const { cols, copy } = this
    const longest = Math.max(...copy.alerts.map((a) => a.length))
    const inner = Math.min(longest + 4, cols - 4)
    const textRoom = inner - 4
    const x = cx - Math.floor((inner + 2) / 2)

    const arrived = Math.floor((t - ARRIVE) / PACKET_EVERY)
    const since = arrived >= 0 ? t - ARRIVE - arrived * PACKET_EVERY : -1
    const flash = since >= 0 ? Math.max(0, 1 - since / 0.6) : 0
    const edge = flash > 0 ? ACCENT : DIM
    const edgeLum = 0.6 + flash * 0.6

    const title = `─ ${copy.title} `
    this.text(x, BOX_TOP, '┌' + title + '─'.repeat(Math.max(0, inner - title.length)) + '┐', edge, edgeLum)
    this.text(x + 3, BOX_TOP, copy.title, flash > 0 ? ACCENT : TEXT, 0.8 + flash * 0.4)
    this.put(x, BOX_TOP + 1, '│', edge, edgeLum)
    this.put(x + inner + 1, BOX_TOP + 1, '│', edge, edgeLum)
    this.text(x, BOX_TOP + 2, '└' + '─'.repeat(inner) + '┘', edge, edgeLum)
    // The packet itself lands on the box's top edge.
    if (flash > 0) this.put(cx, BOX_TOP, '┴', ACCENT, 0.8 + flash * 0.5)

    if (arrived < 0) {
      this.text(cx - 1, BOX_TOP + 1, '···', DIM, 0.5)
      return
    }
    const message = copy.alerts[arrived % copy.alerts.length]!.slice(0, textRoom)
    const typed = Math.min(message.length, Math.floor(since * 40))
    this.put(x + 2, BOX_TOP + 1, '●', ACCENT, 0.8 + flash * 0.5)
    const [head, ...rest] = message.split(' · ')
    const headLen = Math.min(typed, head!.length)
    this.text(x + 4, BOX_TOP + 1, message.slice(0, headLen), TEXT, 1.1)
    if (rest.length) {
      this.text(x + 4 + headLen, BOX_TOP + 1, message.slice(headLen, typed), DIM, 1.2)
    }
  }
}
