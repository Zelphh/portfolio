import type { SectionId } from '@/content/navigation'
import type { StudyKind } from '@/content/types'
import type { ListedCommand } from '@/lib/terminal/names'

/**
 * The full UI copy contract. Both dictionaries are typed against it, so a
 * key added to Portuguese fails the build until English catches up.
 *
 * Domain copy (project write-ups, skill blurbs, certificate descriptions)
 * lives next to its data in `src/content` — this file is chrome only.
 */
export interface Dictionary {
  meta: {
    title: string
    description: string
    /** Human label for this language, shown in the toggle. */
    ogAlt: string
  }

  nav: Readonly<Record<SectionId, string>>

  hero: {
    welcome: string
    /** Keyed by time of day — read client-side from the visitor's own clock. */
    greetings: Readonly<{ morning: string; afternoon: string; evening: string }>
    /** Shown after the greeting one at a time, cycling in this exact order. */
    epithets: readonly [string, ...string[]]
    paragraph: string
    cta: { projects: string; contact: string }
    /** Alt text for the cut-out photo beside the headline. */
    photoAlt: string
  }

  sections: Readonly<Record<SectionId, string>>

  about: {
    paragraphs: readonly [string, string, string]
  }

  experience: {
    /** Pill on the job held right now. */
    current: string
    /** Tag on a role reached by promotion inside the same company. */
    promoted: string
    /** Screen-reader description of the black hole beside the tree. */
    blackHole: string
    /** Credit line under the black hole, before the artist's handle. */
    blackHoleCredit: string
  }

  now: {
    /** Standfirst under the section heading. */
    intro: string
    /** `{date}` */
    updated: string
    githubTitle: string
    githubLink: string
    /** `{date}` — the last day on the calendar. */
    range: string
    total: string
    activeDays: string
    longestStreak: string
    /** Unit after the streak, picked with `Intl.PluralRules`. */
    days: Readonly<{ one: string; other: string }>
    /** Ends of the colour legend. */
    less: string
    more: string
    /** Hover text on a day. `{count}`, `{date}` */
    dayTitle: string
  }

  cases: {
    /** Standfirst under the section heading. */
    intro: string
    /** The three steps every case is told in. */
    problem: string
    solution: string
    result: string
    /** Caption over the before/after bars. */
    benchmark: string
    /** After the ratio on each measure, e.g. `73× less`. */
    less: string
    /** Caption over an illustrative console block. */
    example: string
    /** Link on a card that opens the full case. */
    readMore: string
    /** Aria-label for the dialog's close button. */
    close: string
  }

  skills: {
    tierPro: string
    tierProDescription: string
    tierSecondary: string
    tierSecondaryDescription: string
    legendLabel: string
    listLabel: string
  }

  projects: {
    details: string
    /** Pill on a project that is still being built. */
    inProgress: string
    openSource: string
    openGithub: string
    previous: string
    next: string
    /** Arrows and dots of a project's screenshot gallery. */
    mediaPrevious: string
    mediaNext: string
    /** `{current} / {total}`, the name of each gallery dot. */
    mediaGoTo: string
    close: string
    /** `{current} / {total}` */
    counter: string
    /** Toggle under a project's first paragraph that unfolds the rest. */
    readMore: string
    readLess: string
    /** What the home section says now that the projects have their own page. */
    movedNote: string
    movedLink: string
    pageTitle: string
    pageDescription: string
    /** Header link from the projects page back to the home page. */
    back: string
    /** Accessible name of the always-visible project list. */
    listLabel: string
    listHint: string
    /** Stage before a project is picked. `{total}` */
    idleCount: string
    idlePointer: string
    idleTouch: string
    /** Screen-reader description of the planets beside the project list. */
    orbitLabel: string
  }

  certificates: {
    /** Standfirst under the section heading. */
    intro: string
    /** Badge copy per study kind — the pill on every card and dialog. */
    kinds: Readonly<Record<StudyKind, string>>
    openCertificate: string
    /** Footer note when there is a credential to open, and when there is not. */
    certNote: string
    noCert: string
    /** Aria-label for the click-to-zoom scan and the lightbox's close button. */
    enlarge: string
    close: string
    /** Screen-reader description of the bookshelf under the heading. */
    shelfLabel: string
    /** The open book under the shelf. */
    book: {
      /** Colophon labels on the left page. */
      kind: string
      year: string
      hours: string
      issuer: string
      /** Nudge above the book to pick another one. */
      hint: string
      /** Accessible name of the hidden tab list that mirrors the shelf. */
      tabs: string
    }
  }

  dock: {
    consoleOpen: string
    consoleClose: string
    actionsOpen: string
    actionsClose: string
    contactMe: string
    downloadCv: string
  }

  terminal: {
    title: string
    placeholder: string
    prompt: string
    /** Aria-label for the panel's close button. */
    close: string
    boot: readonly string[]
    helpTitle: string
    /** Nudge that `help` is not the whole list. */
    helpHint: string
    /**
     * One line per command `help` lists. The tuple in `lib/terminal/names`
     * is the contract: add a name there and this record stops compiling
     * until both languages describe it.
     */
    commands: Readonly<Record<ListedCommand, string>>
    whoami: readonly string[]
    neofetchRole: string
    neofetchLabels: Readonly<{
      host: string
      role: string
      location: string
      stack: string
      projects: string
      certs: string
      language: string
      uptime: string
    }>
    skillsTierPro: string
    skillsTierProList: string
    skillsTierSecondary: string
    skillsTierSecondaryList: string
    projectsTitle: string
    /** Suffix on the listed line of a project that is still being built. */
    projectsWip: string
    projectsHint: string
    certsTitle: string
    certsHint: string
    timelineTitle: string
    nowTitle: string
    /** `{date}` */
    nowUpdated: string
    contactTitle: string
    /** `{name}` */
    opening: string
    unknownProject: string
    unknownCertificate: string
    /** `{targets}` */
    copyUsage: string
    copyUnknown: string
    /** `{target}` */
    copyDone: string
    copyFailed: string
    cvDownloading: string
    /** `{section}` */
    goingTo: string
    /** `{sections}` */
    unknownSection: string
    /** `{locale}` */
    langCurrent: string
    /** `{locales}` */
    langUsage: string
    langAlready: string
    langUnknown: string
    /** `{locale}` */
    langSwitching: string
    historyTitle: string
    historyEmpty: string
    /** `{command}` */
    notFound: string
    /** Printed by the hidden `tetris` command. */
    tetris: readonly string[]
    bonfireLit: string
    praise: string
    matrixHint: string
    matrixStop: string
    /** The hidden `snake` command and the board it opens. */
    snake: {
      intro: string
      label: string
      /** `{score}` */
      score: string
      /** `{best}` */
      best: string
      ready: string
      controls: string
      paused: string
      /** `{score}` */
      over: string
      exit: string
      /** `{score}` — printed back in the console on the way out. */
      result: string
    }
    sudoDenied: string
    sudoGranted: readonly string[]
  }

  footer: {
    note: string
    location: string
  }

  notFound: {
    title: string
    message: string
    back: string
  }

  a11y: {
    /** `{language}` */
    switchLanguage: string
    grass: string
    coffee: string
    /** `{total}` */
    contributions: string
    /** `{name}` */
    logo: string
    skipToContent: string
  }
}
