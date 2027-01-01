import type { Localized } from '@/i18n/config'

/** How deeply the owner works with a skill. Drives colour and badge copy. */
export type SkillTier = 'pro' | 'secondary'

/**
 * Skills either show a static vendor icon or one of the animated ASCII
 * logos. Keeping this a tagged union means a card can never ask for both.
 */
export type SkillVisual =
  | { kind: 'icon'; src: string }
  | { kind: 'ascii'; logo: AsciiLogoName }

export type AsciiLogoName = 'react' | 'node' | 'git' | 'c' | 'rust'

export interface Skill {
  readonly id: string
  readonly name: string
  readonly tier: SkillTier
  readonly visual: SkillVisual
  /** Small icon used by the marquee, which never renders ASCII. */
  readonly marqueeIcon: string
  readonly note: Localized<string>
  /** Bullet points. A single entry renders as a plain line, several as a list. */
  readonly blurb: Localized<readonly string[]>
}

/**
 * Card and dialog artwork.
 *
 * `logo` and `image` differ in how they are framed, not in file type: a logo
 * is transparent art that should float on the card's own surface, while an
 * image is an opaque screenshot that wants a dark backdrop behind its
 * letterbox bars. Screen recordings are served as-is and play muted, so they
 * never need controls or a soundtrack.
 */
export type ProjectCover =
  | { kind: 'logo'; src: string }
  | { kind: 'image'; src: string }
  | { kind: 'video'; src: string }

export interface Project {
  readonly id: string
  readonly year: string
  readonly stack: string
  readonly url: string
  /** Card artwork. Absent while a project has none, which draws a placeholder. */
  readonly cover?: ProjectCover
  /**
   * Screenshots and recordings shown one at a time in the dialog and on the
   * projects page, for when the inside wants more (or other) shots than the
   * card does — an app icon on the card, the full screens inside. Falls back
   * to `cover` alone.
   */
  readonly gallery?: readonly ProjectCover[]
  /** Short claims about how it was built, drawn as pills on the card. */
  readonly badges?: Localized<readonly string[]>
  /**
   * Still being built. Draws the work-in-progress pill on the card and in
   * the dialog. A flag rather than a date in `year`, so the marker never
   * needs revisiting to stay true — flipping it off is the whole edit.
   */
  readonly inProgress?: boolean
  readonly name: Localized<string>
  readonly summary: Localized<string>
  /** Long write-up. Paragraphs are separate entries, not `\n\n` in a string. */
  readonly story: Localized<readonly string[]>
}

/**
 * What a study entry is, which drives the pill colour and its label. A
 * degree, a course taken somewhere, or a proficiency exam — the three
 * things that end up on this shelf.
 */
export type StudyKind = 'degree' | 'course' | 'certification'

export interface Certificate {
  readonly id: string
  readonly kind: StudyKind
  readonly issuer: string
  /** Printed on the dialog's badge. Ranges read `2024 → 2027`, open-ended ones `2024 →`. */
  readonly year: string
  /** Course load. Absent where it means nothing — a degree, an exam. */
  readonly hours?: string
  /** Vendor mark, drawn on the card and blown up as its watermark. */
  readonly icon: string
  /** Public link to the credential. Absent while there is nothing to open. */
  readonly url?: string
  /** Scan of the certificate itself, enlarged from the dialog when present. */
  readonly image?: string
  /** `image`'s intrinsic `width / height`, e.g. `'1600 / 1131'`. */
  readonly imageAspect?: string
  /**
   * Proportions of the dialog's hero when it should show only the top of a
   * tall scan; the lightbox still opens the whole of it. Absent, the hero
   * takes `imageAspect`.
   */
  readonly previewAspect?: string
  /**
   * Institution's own mark, shown in the dialog's hero in place of `icon`
   * when there is no scan. Drawn on its own background, so it may be opaque.
   */
  readonly logo?: string
  readonly name: Localized<string>
  /** Short title written down its book's spine on the shelf; keep it under eight letters. */
  readonly spine: string
  /** One-liner on the card, clamped to two lines (four on the tall one). */
  readonly summary: Localized<string>
  /** Long write-up. Paragraphs are separate entries, not one string. */
  readonly story: Localized<readonly string[]>
  /** What the study actually covered, drawn as pills under the write-up. */
  readonly topics: Localized<readonly string[]>
}

export interface ContactChannel {
  readonly id: string
  readonly mark: string
  readonly name: string
  readonly handle: string
  readonly url: string
}

export interface ExperienceEntry {
  readonly id: string
  readonly company: string
  readonly role: Localized<string>
  readonly period: {
    readonly start: Localized<string>
    readonly end: Localized<string>
  }
  /** The job held right now, drawn with the accent and a "current" pill. */
  readonly current: boolean
  /** What the job actually involved. Empty where there is nothing to add. */
  readonly highlights: Localized<readonly string[]>
  /** Tools used there, drawn as pills under the highlights. */
  readonly stack: readonly string[]
}

/**
 * One pill on a "now" line. The mark is what the hover panel shows, so a
 * tag without one is a word the icon set has nothing for — a practice, a
 * year — and it stays a word there too.
 */
export interface NowTag {
  readonly label: string
  readonly icon?: string
}

/** One line of the "now" page: what kind of thing, and what it is. */
export interface NowEntry {
  readonly id: string
  readonly label: Localized<string>
  /** Line mark, drawn in the gutter so the rows read apart at a glance. */
  readonly icon: string
  readonly text: Localized<string>
  /** What the line is made of, drawn as pills beside the text. */
  readonly tags: readonly NowTag[]
}

export interface TimelineEntry {
  readonly company: string | null
  readonly role: Localized<string>
  /**
   * When the stint started and ended, printed in the gutter to the left of
   * the rule. `null` on the open-ended last entry, which has no dates.
   */
  readonly period: {
    readonly start: Localized<string>
    readonly end: Localized<string>
  } | null
  /** The open-ended last entry, drawn with an arrow and a blinking cursor. */
  readonly current: boolean
}
