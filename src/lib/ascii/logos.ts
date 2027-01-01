/**
 * The skill logos (react, node, git, c, rust), drawn like the rest of the field art:
 * every cell asks how hot the light is there, and the answer becomes a
 * letter and a colour.
 *
 *   react  three electrons riding tilted orbits around a glowing nucleus;
 *   node   a solid hexagon with an N, a light looping round its rim;
 *   git    a solid diamond with the branch glyph, commits running along it;
 *   c      a solid letter, a light writing it from tip to tip;
 *   rust   a turning gear with an R held still inside.
 *
 * They are complete from the first frame, with no intro: picking a skill
 * shows its logo right away. All of them turn slowly, lingering face on so
 * the logo stays readable, lean towards the pointer and send out a ripple of
 * light when pressed.
 *
 * Coordinates are in frame units: the box is 1 tall, centred on 0, y up and
 * z towards the viewer.
 */

import type { AsciiLogoName } from '@/content/types'
import {
  type BoxPoint,
  type CellField,
  clamp01,
  mod,
  mulberry32,
  type Rgb,
  smooth,
  TAU,
  tangentLetter,
} from './field'

/** Letter pools, dark to bright. */
const POOLS = ['.,:;', '1il!;:', 'rtfjcvxz', 'aeoun0{}', '08B$#&%'] as const

/** Five steps from dark to white hot, then the glyph and the dust. */
const GLYPH = 5
const DUST = 6

export const LOGO_COLORS: Readonly<Record<AsciiLogoName, readonly Rgb[]>> = {
  react: [
    [22, 84, 112],
    [34, 132, 168],
    [58, 180, 214],
    [97, 218, 251],
    [206, 244, 255],
    [255, 255, 255],
    [70, 104, 116],
  ],
  node: [
    [44, 84, 36],
    [62, 122, 48],
    [88, 160, 62],
    [126, 200, 82],
    [206, 244, 170],
    [246, 255, 236],
    [84, 104, 74],
  ],
  git: [
    [124, 40, 22],
    [178, 56, 30],
    [226, 74, 42],
    [248, 112, 66],
    [255, 202, 164],
    [255, 250, 242],
    [124, 84, 68],
  ],
  c: [
    [52, 68, 98],
    [76, 100, 140],
    [112, 140, 182],
    [160, 184, 214],
    [228, 238, 250],
    [255, 255, 255],
    [88, 98, 116],
  ],
  rust: [
    [104, 54, 30],
    [150, 78, 44],
    [201, 116, 74],
    [232, 152, 104],
    [255, 218, 188],
    [255, 250, 244],
    [116, 90, 74],
  ],
}

/** Rows of the grid; the canvas sizes its font to fit them. */
export const LOGO_ROWS = 30
/** Still frame for reduced motion: turned just enough to show its depth. */
export const LOGO_STILL = 1.6

/** Average turning speed (rad/s), and how much it slows down face on. */
const SPIN = 0.5
const LINGER = 0.7
/** Distance from the eye to the logo's centre. */
const EYE = 2.6
/** How far the pointer can turn the logo (rad). */
const LEAN = 0.4
/** Seconds a pressed ripple lasts, and how fast it runs out. */
const RIPPLE_TIME = 1.4
const RIPPLE_SPEED = 0.75

type Vec3 = readonly [number, number, number]

const gauss = (x: number) => Math.exp(-x * x)

/** Buffers, rotation and pointer handling shared by every logo. */
abstract class LogoField implements CellField {
  readonly chars: string[]
  readonly tags: Uint8Array
  readonly lum: Float32Array

  protected readonly rnd: Float32Array
  protected readonly hsh: Uint8Array
  protected cosYaw = 1
  protected sinYaw = 0
  protected cosPitch = 1
  protected sinPitch = 0

  private target = { x: 0, y: 0 }
  private lean = { x: 0, y: 0 }
  private ripple: { x: number; y: number; start: number } | null = null
  private now = 0

  constructor(
    readonly cols: number,
    readonly rows: number,
    protected readonly aspect: number,
  ) {
    const n = cols * rows
    this.chars = new Array<string>(n).fill(' ')
    this.tags = new Uint8Array(n)
    this.lum = new Float32Array(n)
    this.rnd = new Float32Array(n)
    this.hsh = new Uint8Array(n)
    const random = mulberry32(11)
    for (let k = 0; k < n; k++) {
      this.rnd[k] = random()
      this.hsh[k] = Math.floor(random() * 256)
    }
  }

  pointer(point: BoxPoint | null): void {
    this.target = point
      ? { x: (point.x - 0.5) * 2, y: (point.y - 0.5) * 2 }
      : { x: 0, y: 0 }
  }

  press(point: BoxPoint): void {
    this.ripple = {
      x: (point.x - 0.5) * this.aspect,
      y: 0.5 - point.y,
      start: this.now,
    }
  }

  render(t: number): void {
    const dt = Math.min(Math.max(t - this.now, 0), 0.1)
    this.now = t
    const follow = Math.min(1, dt * 5)
    this.lean.x += (this.target.x - this.lean.x) * follow
    this.lean.y += (this.target.y - this.lean.y) * follow

    const yaw = this.turn(t) + this.lean.x * LEAN
    const pitch = this.pitch + 0.05 * Math.sin(0.7 * t) + this.lean.y * LEAN
    this.cosYaw = Math.cos(yaw)
    this.sinYaw = Math.sin(yaw)
    this.cosPitch = Math.cos(pitch)
    this.sinPitch = Math.sin(pitch)

    this.chars.fill(' ')
    this.lum.fill(0)
    this.dust(t)
    this.draw(t)
  }

  /** How far above the logo it is seen from (rad). */
  protected abstract readonly pitch: number
  protected abstract draw(t: number): void

  /** Where the logo is facing (rad): full turns, slower when face on. */
  protected turn(t: number): number {
    const turn = SPIN * t
    return turn - (LINGER / 2) * Math.sin(2 * turn)
  }

  protected cellX(col: number): number {
    return ((col + 0.5) / this.cols - 0.5) * this.aspect
  }

  protected cellY(row: number): number {
    return 0.5 - (row + 0.5) / this.rows
  }

  /** From the logo's own space to the viewer's. */
  protected toView([x, y, z]: Vec3): Vec3 {
    const x1 = x * this.cosYaw + z * this.sinYaw
    const z1 = -x * this.sinYaw + z * this.cosYaw
    return [
      x1,
      y * this.cosPitch - z1 * this.sinPitch,
      y * this.sinPitch + z1 * this.cosPitch,
    ]
  }

  /** From the viewer's space back to the logo's own. */
  protected toLogo([x, y, z]: Vec3): Vec3 {
    const y1 = y * this.cosPitch + z * this.sinPitch
    const z1 = -y * this.sinPitch + z * this.cosPitch
    return [
      x * this.cosYaw - z1 * this.sinYaw,
      y1,
      x * this.sinYaw + z1 * this.cosYaw,
    ]
  }

  /** Extra heat from a pressed ripple passing over a point on screen. */
  protected rippleAt(x: number, y: number): number {
    if (!this.ripple) return 0
    const age = this.now - this.ripple.start
    if (age > RIPPLE_TIME) return 0
    const r = Math.hypot(x - this.ripple.x, y - this.ripple.y)
    return gauss((r - age * RIPPLE_SPEED) / 0.06) * (1 - age / RIPPLE_TIME)
  }

  /** Writes a cell lit by `heat`, as `stroke` or a letter of that heat. */
  protected burn(k: number, heat: number, drift: number, stroke?: string) {
    const level = Math.min(4, Math.max(0, Math.floor(heat * 4.6)))
    const pool = POOLS[level]!
    this.chars[k] = stroke ?? pool[mod(this.hsh[k]! + Math.floor(drift), pool.length)]!
    this.tags[k] = level
    this.lum[k] = Math.min(1.3, 0.55 + 0.65 * heat)
  }

  /** A few motes around the logo, twinkling. */
  private dust(t: number) {
    for (let k = 0; k < this.rnd.length; k++) {
      const p = this.rnd[k]!
      if (p > 0.006) continue
      this.chars[k] = p < 0.0012 ? '+' : p < 0.003 ? '*' : '.'
      this.tags[k] = DUST
      this.lum[k] = 0.6 + 0.35 * Math.sin(1.3 * t + p * 7000)
    }
  }
}

// ─── React ──────────────────────────────────────────────────────────────

const NUCLEUS_R = 0.072
const ORBIT_R = 0.46
/** How open the orbits look face on: the logo's ellipse, as a tilted circle. */
const ORBIT_OPEN = 0.37
const ORBIT_DEPTH = Math.sqrt(1 - ORBIT_OPEN ** 2)
const ORBIT_ROLLS = [0, Math.PI / 3, (2 * Math.PI) / 3] as const
const ORBIT_STEPS = 300
/** Turns per second of an electron, and the length of its tail (rad). */
const ELECTRON_SPEED = 0.34
const TAIL = 1.1

class ReactField extends LogoField {
  // Level, or the three orbits would not open evenly.
  protected readonly pitch = 0
  private readonly heat = new Float32Array(this.cols * this.rows)
  private readonly strokes = new Array<string>(this.cols * this.rows).fill(' ')

  protected draw(t: number): void {
    const { heat, cols, rows } = this
    heat.fill(0)
    ORBIT_ROLLS.forEach((roll, i) => this.orbit(roll, i, t))

    for (let row = 0; row < rows; row++) {
      const y = this.cellY(row)
      for (let col = 0; col < cols; col++) {
        const x = this.cellX(col)
        const k = row * cols + col
        const r = Math.hypot(x, y)

        let h = heat[k]!
        let stroke: string | undefined = this.strokes[k]!
        // White-hot heads are letters, the orbit itself is strokes.
        if (h > 0.95) stroke = undefined

        // The nucleus: a lit ball with a breathing corona.
        const a = Math.atan2(y, x)
        const breath = 1 + 0.2 * Math.sin(3 * a + 1.1 * t) + 0.14 * Math.sin(5 * a - 0.8 * t)
        const ball =
          r < NUCLEUS_R
            ? 0.72 + 0.38 * Math.sqrt(1 - (r / NUCLEUS_R) ** 2)
            : 0.75 * gauss((r - NUCLEUS_R) / (0.045 * breath))
        if (ball > h) {
          h = ball
          stroke = undefined
        }
        if (h < 0.1) continue
        this.burn(k, h + 0.6 * this.rippleAt(x, y), 2 * t + 12 * r, stroke)
      }
    }
  }

  /** Lays one orbit's light into the heat buffer, its electron included. */
  private orbit(roll: number, index: number, t: number) {
    const { cols, rows, aspect, heat } = this
    const cosRoll = Math.cos(roll)
    const sinRoll = Math.sin(roll)
    // The orbit's two axes on screen; every point is a mix of them.
    const [ux, uy, uz] = this.toView([cosRoll, sinRoll, 0])
    const [wx, wy, wz] = this.toView([
      -ORBIT_OPEN * sinRoll,
      ORBIT_OPEN * cosRoll,
      ORBIT_DEPTH,
    ])
    const electron = TAU * (ELECTRON_SPEED * t + index / 3)
    let lastX = 0
    let lastY = 0

    for (let s = 0; s <= ORBIT_STEPS; s++) {
      const angle = (s / ORBIT_STEPS) * TAU
      const u = ORBIT_R * Math.cos(angle)
      const v = ORBIT_R * Math.sin(angle)
      const vz = u * uz + v * wz
      const near = EYE / (EYE - vz)
      const x = (u * ux + v * wx) * near
      const y = (u * uy + v * wy) * near
      const dx = x - lastX
      const dy = y - lastY
      lastX = x
      lastY = y
      // The first step only gives the second one a direction.
      if (s === 0) continue
      if (vz < 0 && Math.hypot(x, y) < NUCLEUS_R) continue

      const behind = mod(electron - angle, TAU)
      const ahead = TAU - behind
      const comet = Math.max(Math.exp(-behind / TAIL), gauss(ahead / 0.07))
      const depth = 0.5 + 0.5 * (vz / ORBIT_R)
      const light = 0.3 + 0.24 * depth + comet * (0.45 + 0.3 * depth)
      // The electron itself is a little wider than its orbit.
      const width = 0.62 + 0.75 * gauss(Math.min(behind, ahead) / 0.09)

      const col = (x / aspect + 0.5) * cols - 0.5
      const row = (0.5 - y) * rows - 0.5
      const stroke = tangentLetter(dx, -dy)
      for (let j = Math.floor(row); j <= Math.floor(row) + 1; j++) {
        if (j < 0 || j >= rows) continue
        for (let i = Math.floor(col) - 1; i <= Math.floor(col) + 2; i++) {
          if (i < 0 || i >= cols) continue
          // Cells are about twice as tall as wide.
          const far = Math.hypot((i - col) * 0.6, j - row) / width
          const h = light * gauss(far)
          const k = j * cols + i
          if (far < 1 && h > heat[k]!) {
            heat[k] = h
            this.strokes[k] = stroke
          }
        }
      }
    }
  }
}

// ─── Solids: node and git ───────────────────────────────────────────────

/** A face of the prism: the plane `x * nx + y * ny + z * nz = d`. */
type Plane = readonly [nx: number, ny: number, nz: number, d: number]

/** Light comes from the upper left, in front. */
const LIGHT: Vec3 = [-0.42, 0.52, 0.74]
/** Edges are drawn this wide. */
const RIM = 0.021

/** A prism's planes: its sides as `[angle, distance]`, then front and back. */
function prism(sides: readonly (readonly [number, number])[], halfDepth: number): Plane[] {
  return [
    ...sides.map(([a, d]): Plane => [Math.cos(a), Math.sin(a), 0, d]),
    [0, 0, 1, halfDepth],
    [0, 0, -1, halfDepth],
  ]
}

/** Distance from a point to a segment, and how far along it (0..1) it is. */
function segment(x: number, y: number, [x0, y0, x1, y1]: Segment) {
  const dx = x1 - x0
  const dy = y1 - y0
  const at = clamp01(((x - x0) * dx + (y - y0) * dy) / (dx * dx + dy * dy))
  return { far: Math.hypot(x - x0 - dx * at, y - y0 - dy * at), at }
}
type Segment = readonly [x0: number, y0: number, x1: number, y1: number]

/** Slow currents under a surface, so its letters keep moving. */
const flowAt = (x: number, y: number, t: number) =>
  Math.sin(9 * x + 1.4 * Math.sin(7 * y + 0.8 * t) + 0.9 * t) * 0.6 +
  Math.sin(13 * y - 6 * x - 0.7 * t) * 0.4

/** Where the band of light that crosses a face now and then is. */
const sheenAt = (t: number) => mod(t * 0.42, 2.4) - 0.8

/** A convex prism seen through every cell, with a glyph on both faces. */
abstract class SolidField extends LogoField {
  // Slightly from above, to show the thickness.
  protected readonly pitch = 0.2
  protected abstract readonly planes: readonly Plane[]
  /** How bright the faces are before light falls on them. */
  protected abstract readonly body: number

  /** Brightness of the glyph at a point of the face, or 0 off the glyph. */
  protected abstract glyph(x: number, y: number, t: number): number
  /** Extra heat on the rim at angle `a` round the face. */
  protected abstract rim(a: number, t: number): number

  protected draw(t: number): void {
    const { cols, rows, planes } = this
    const count = planes.length
    // The eye, and the ray through a cell as a mix of three vectors.
    const eye = this.toLogo([0, 0, EYE])
    const ahead = this.toLogo([0, 0, -EYE])
    const right = this.toLogo([1, 0, 0])
    const up = this.toLogo([0, 1, 0])
    const normals = planes.map(([nx, ny, nz]) => this.toView([nx, ny, nz]))
    const lights = normals.map((n) =>
      Math.max(0, n[0] * LIGHT[0] + n[1] * LIGHT[1] + n[2] * LIGHT[2]),
    )
    const sheen = sheenAt(t)

    for (let row = 0; row < rows; row++) {
      const sy = this.cellY(row)
      for (let col = 0; col < cols; col++) {
        const sx = this.cellX(col)
        const rx = ahead[0] + sx * right[0] + sy * up[0]
        const ry = ahead[1] + sx * right[1] + sy * up[1]
        const rz = ahead[2] + sx * right[2] + sy * up[2]

        // Where the ray enters the prism, and through which plane.
        let enter = -Infinity
        let leave = Infinity
        let hit = -1
        for (let i = 0; i < count; i++) {
          const [nx, ny, nz, d] = planes[i]!
          const along = nx * rx + ny * ry + nz * rz
          const gap = d - (nx * eye[0] + ny * eye[1] + nz * eye[2])
          if (Math.abs(along) < 1e-9) {
            if (gap < 0) leave = -Infinity
          } else if (along > 0) {
            leave = Math.min(leave, gap / along)
          } else if (gap / along > enter) {
            enter = gap / along
            hit = i
          }
        }
        if (hit < 0 || enter >= leave) continue

        const x = eye[0] + rx * enter
        const y = eye[1] + ry * enter
        const z = eye[2] + rz * enter

        // The nearest other plane: close to it, this is an edge.
        let edge = Infinity
        let other = 0
        for (let i = 0; i < count; i++) {
          if (i === hit) continue
          const [nx, ny, nz, d] = planes[i]!
          const gap = d - (nx * x + ny * y + nz * z)
          if (gap < edge) {
            edge = gap
            other = i
          }
        }

        const k = row * cols + col
        const light = lights[hit]!
        const wave = this.rippleAt(sx, sy)

        if (edge < RIM) {
          // An edge runs along both of its planes.
          const a = normals[hit]!
          const b = normals[other]!
          const stroke = tangentLetter(a[1] * b[2] - a[2] * b[1], a[0] * b[2] - a[2] * b[0])
          const heat = 0.56 + 0.16 * light + this.rim(Math.atan2(y, x), t) + 0.5 * wave
          this.burn(k, heat, 0, stroke)
          continue
        }

        const flow = flowAt(x, y, t)

        // The thickness, darker than the faces.
        if (hit < count - 2) {
          this.burn(k, 0.08 + 0.34 * light + 0.05 * flow + 0.6 * wave, flow)
          continue
        }

        // Mirrored on the back, so the glyph reads right from both sides.
        const gx = z > 0 ? x : -x
        const mark = this.glyph(gx, y, t)
        if (mark > 0) {
          this.burn(k, 0.95, 0)
          this.tags[k] = GLYPH
          this.lum[k] = Math.min(1.25, mark + 0.3 * wave)
          continue
        }
        const shine = 0.3 * gauss((gx * 0.8 + y * 0.6 - sheen) / 0.07)
        this.burn(k, this.body + 0.2 * light + 0.11 * flow + shine + 0.6 * wave, 1.5 * flow + 0.5 * t)
      }
    }
  }
}

/** Strokes of the N, half as wide as `N_WIDTH`. */
const N_STROKES: readonly Segment[] = [
  [-0.125, -0.16, -0.125, 0.16],
  [-0.125, 0.16, 0.125, -0.16],
  [0.125, -0.16, 0.125, 0.16],
]
const N_WIDTH = 0.03

/** The event loop, as a light that never stops going round the rim. */
class NodeField extends SolidField {
  protected readonly planes = prism(
    Array.from({ length: 6 }, (_, i) => [(i * TAU) / 6, 0.375] as const),
    0.085,
  )
  protected readonly body = 0.2

  protected glyph(x: number, y: number): number {
    return N_STROKES.some((s) => segment(x, y, s).far < N_WIDTH) ? 1.05 : 0
  }

  protected rim(a: number, t: number): number {
    const behind = mod(a + 1.9 * t, TAU)
    return 0.5 * Math.max(Math.exp(-behind / 0.9), gauss((TAU - behind) / 0.12))
  }
}

/** The branch: in from the edge, down the trunk, and off to the right. */
const BRANCH: readonly Segment[] = [
  [-0.155, 0.34, 0, 0.185],
  [0, 0.185, 0, -0.185],
  [0, 0.185, 0.175, 0.01],
]
const COMMITS = [
  [0, 0.185],
  [0, -0.185],
  [0.175, 0.01],
] as const
const BRANCH_WIDTH = 0.016
const COMMIT_R = 0.062

/** Commits run in from the edge, then down both branches at once. */
class GitField extends SolidField {
  protected readonly planes = prism(
    [
      // The diamond's four sides, and its corners cut slightly flat.
      ...Array.from({ length: 4 }, (_, i) => [TAU / 8 + (i * TAU) / 4, 0.325] as const),
      ...Array.from({ length: 4 }, (_, i) => [(i * TAU) / 4, 0.425] as const),
    ],
    0.075,
  )
  protected readonly body = 0.38

  protected glyph(x: number, y: number, t: number): number {
    /** Where the running commit is: 0..1 on the way in, 1..2 on a branch. */
    const run = mod(t * 0.9, 3.2)
    let mark = 0
    BRANCH.forEach((line, i) => {
      const { far, at } = segment(x, y, line)
      if (far > BRANCH_WIDTH) return
      const along = i === 0 ? at : 1 + at
      mark = Math.max(mark, 0.68 + 0.5 * gauss((along - run) / 0.22))
    })
    COMMITS.forEach(([cx, cy], i) => {
      if (Math.hypot(x - cx, y - cy) > COMMIT_R) return
      // Each commit lights up as the run reaches it, then settles.
      const since = run - (i === 0 ? 1 : 2)
      mark = Math.max(mark, 1 + (since > 0 ? 0.25 * Math.exp(-since / 0.4) : 0))
    })
    return mark
  }

  protected rim(): number {
    return 0.12
  }
}

// ─── Cut-outs: c and rust ───────────────────────────────────────────────

/** Everything of a cut-out fits in this radius. */
const REACH = 0.48
const MARCH_STEPS = 32
const NUDGE = 0.002

/**
 * A flat shape with holes, given some thickness. The ray through each cell
 * walks the slab by the distance to the shape until it touches it.
 *
 * You can see through these, so the back cannot carry its own unmirrored
 * glyph as the prisms do. Instead the whole shape is swapped for its mirror
 * image while it is edge on, when the swap cannot be seen.
 */
abstract class CutoutField extends LogoField {
  protected readonly pitch: number = 0.16
  protected abstract readonly halfDepth: number
  protected abstract readonly body: number
  /** 1 while the front faces us, -1 while the (swapped) back does. */
  protected side = 1

  /** Distance to the shape's outline, negative inside; never overestimated. */
  protected abstract distance(x: number, y: number, t: number): number
  /** Whether a point of the shape belongs to its white glyph. */
  protected abstract isGlyph(x: number, y: number): boolean
  /** Extra heat from whatever light runs over the shape. */
  protected abstract glow(x: number, y: number, t: number): number

  protected draw(t: number): void {
    const { cols, rows, halfDepth } = this
    // Past edge on, half a turn more brings the front round again.
    this.side = this.toLogo([0, 0, EYE])[2] < 0 ? -1 : 1
    this.cosYaw *= this.side
    this.sinYaw *= this.side
    const eye = this.toLogo([0, 0, EYE])
    const ahead = this.toLogo([0, 0, -EYE])
    const right = this.toLogo([1, 0, 0])
    const up = this.toLogo([0, 1, 0])
    // The light, seen from the logo, and the face's axes on screen.
    const light = this.toLogo(LIGHT)
    const [ax, ay] = this.toView([1, 0, 0])
    const [bx, by] = this.toView([0, 1, 0])
    const faceLight = Math.max(0, light[2])
    const sheen = sheenAt(t)

    for (let row = 0; row < rows; row++) {
      const sy = this.cellY(row)
      for (let col = 0; col < cols; col++) {
        const sx = this.cellX(col)
        const rx = ahead[0] + sx * right[0] + sy * up[0]
        const ry = ahead[1] + sx * right[1] + sy * up[1]
        const rz = ahead[2] + sx * right[2] + sy * up[2]

        // In through one face and out the other, no further than the shape
        // reaches: edge on, a ray can run along the slab without leaving it.
        const front = (halfDepth - eye[2]) / rz
        const back = (-halfDepth - eye[2]) / rz
        const enter = Math.max(Math.min(front, back), 1 - REACH / EYE)
        const leave = Math.min(Math.max(front, back), 1 + REACH / EYE)
        const pace = Math.hypot(rx, ry)
        let at = enter
        let gap = Infinity
        for (let step = 0; step < MARCH_STEPS && at <= leave; step++) {
          const px = eye[0] + rx * at
          const py = eye[1] + ry * at
          const outside = Math.hypot(px, py) - REACH
          gap = outside > 0.05 ? outside : this.distance(px, py, t)
          if (gap < NUDGE) break
          at += Math.max(gap, NUDGE) / Math.max(pace, 1e-6)
        }
        if (gap >= NUDGE || at > leave) continue

        const x = eye[0] + rx * at
        const y = eye[1] + ry * at
        const k = row * cols + col
        const wave = this.rippleAt(sx, sy)
        const onFace = at === front

        if (onFace && this.isGlyph(x, y)) {
          this.burn(k, 0.95, 0)
          this.tags[k] = GLYPH
          this.lum[k] = Math.min(1.25, 1.05 + 0.3 * wave)
          continue
        }

        // Which way the outline faces here.
        let nx = this.distance(x + NUDGE, y, t) - this.distance(x - NUDGE, y, t)
        let ny = this.distance(x, y + NUDGE, t) - this.distance(x, y - NUDGE, t)
        const size = Math.hypot(nx, ny) || 1
        nx /= size
        ny /= size
        const flow = flowAt(x * this.side, y, t)
        const glow = this.glow(x, y, t)

        if (!onFace) {
          // The thickness, darker than the faces.
          const lit = Math.max(0, nx * light[0] + ny * light[1])
          this.burn(k, 0.08 + 0.34 * lit + 0.05 * flow + 0.4 * glow + 0.6 * wave, flow)
          continue
        }
        if (gap > -RIM) {
          const stroke = tangentLetter(nx * bx - ny * ax, ny * ay - nx * by)
          this.burn(k, 0.56 + 0.16 * faceLight + glow + 0.5 * wave, 0, stroke)
          continue
        }
        const shine = 0.3 * gauss((x * 0.8 + y * 0.6 - sheen) / 0.07)
        this.burn(
          k,
          this.body + 0.2 * faceLight + 0.11 * flow + shine + glow + 0.6 * wave,
          1.5 * flow + 0.5 * t,
        )
      }
    }
  }
}

const C_RADIUS = 0.305
const C_WIDTH = 0.115
/** Half the height of the letter's mouth. */
const C_MOUTH = 0.105

/** The letter, rewritten over and over by a light running along it. */
class CField extends CutoutField {
  protected readonly halfDepth = 0.085
  protected readonly body = 0.36

  protected distance(x: number, y: number): number {
    const ring = Math.abs(Math.hypot(x, y) - C_RADIUS) - C_WIDTH
    // The mouth closes as the letter turns edge on, and opens on the other
    // side, so it never has to jump across.
    const open = smooth(Math.abs(this.cosYaw) * 1.8)
    const mouth = (C_MOUTH + RIM) * open - RIM
    return Math.max(ring, Math.min(x, mouth - Math.abs(y)))
  }

  protected isGlyph(): boolean {
    return false
  }

  protected glow(x: number, y: number, t: number): number {
    // From the upper tip round to the lower one, then a short rest.
    const behind = mod(1.9 * t, TAU + 1.5) - mod(Math.atan2(y, x), TAU)
    return 0.55 * (behind > 0 ? Math.exp(-behind / 0.7) : gauss(behind / 0.12))
  }
}

const GEAR_R = 0.335
const GEAR_WIDTH = 0.042
const TEETH = 16
/** Middle of a tooth, and half its length and width. */
const TOOTH_R = 0.395
const TOOTH_LENGTH = 0.05
const TOOTH_WIDTH = 0.034
const GEAR_SPEED = 0.3

const R_STROKES: readonly Segment[] = [
  [-0.1, -0.16, -0.1, 0.16],
  [-0.1, 0.16, 0.035, 0.16],
  [-0.1, 0, 0.035, 0],
  [0.02, 0, 0.115, -0.16],
]
/** The R's bowl: a half circle closing its two bars. */
const BOWL_X = 0.035
const BOWL_Y = 0.08
const R_WIDTH = 0.032
/** Between the R and the gear around it. */
const R_REACH = 0.26

/** The gear keeps turning round the R, which stays upright. */
class RustField extends CutoutField {
  protected readonly halfDepth = 0.06
  protected readonly body = 0.34

  protected distance(x: number, y: number, t: number): number {
    const r = Math.hypot(x, y)
    const ring = Math.abs(r - GEAR_R) - GEAR_WIDTH
    // Every tooth is the same one, folded round.
    const a = mod(Math.atan2(y, x * this.side) - GEAR_SPEED * t, TAU / TEETH) - TAU / TEETH / 2
    const tooth = Math.max(
      Math.abs(r * Math.cos(a) - TOOTH_R) - TOOTH_LENGTH,
      Math.abs(r * Math.sin(a)) - TOOTH_WIDTH,
    )
    let letter =
      x > BOWL_X ? Math.abs(Math.hypot(x - BOWL_X, y - BOWL_Y) - BOWL_Y) : Infinity
    for (const stroke of R_STROKES) letter = Math.min(letter, segment(x, y, stroke).far)
    return Math.min(ring, tooth, letter - R_WIDTH)
  }

  protected isGlyph(x: number, y: number): boolean {
    return Math.hypot(x, y) < R_REACH
  }

  protected glow(x: number, y: number, t: number): number {
    if (this.isGlyph(x, y)) return 0
    // A spark riding the gear, faster than it turns.
    const behind = mod(1.6 * t - Math.atan2(y, x * this.side), TAU)
    return 0.45 * Math.max(Math.exp(-behind / 0.8), gauss((TAU - behind) / 0.12))
  }
}

const FIELDS = {
  react: ReactField,
  node: NodeField,
  git: GitField,
  c: CField,
  rust: RustField,
} as const

export function createLogo(
  logo: AsciiLogoName,
  cols: number,
  rows: number,
  aspect: number,
): CellField {
  return new FIELDS[logo](cols, rows, aspect)
}
