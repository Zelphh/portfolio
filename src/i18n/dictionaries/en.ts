import type { Dictionary } from '../types'

export const en: Dictionary = {
  meta: {
    title: 'zelph — Full stack developer',
    description:
      "zelph's portfolio: Node, React and Postgres, with animated ASCII art and a terminal that answers. Projects, studies and contact.",
    ogAlt: 'English',
  },

  nav: {
    sobre: 'About',
    experiencia: 'Experience',
    cases: 'Cases',
    skills: 'Skills',
    projetos: 'Projects',
    certificados: 'Studies',
    // agora: 'Now', // seção desativada por enquanto
    contato: 'Contact',
  },

  hero: {
    welcome: '~/ welcome',
    greetings: {
      morning: 'Good morning,',
      afternoon: 'Good afternoon,',
      evening: 'Good evening,',
    },
    epithets: [
      'curious one',
      'champ',
      'person',
      'friend?',
      'traveler',
      // 'visitor',
    ],
    paragraph:
      "Welcome to my site. Here I share what I build, what I'm learning and anything else I find interesting.",
    cta: { projects: 'see projects', contact: 'talk to me' },
    photoAlt: 'Photo of Matheus Tartari, aka Zelph',
  },

  sections: {
    sobre: 'About',
    experiencia: 'Experience',
    cases: 'Cases',
    skills: 'Skills',
    projetos: 'Projects',
    certificados: 'Studies',
    // agora: 'Now', // seção desativada por enquanto
    contato: 'Contact',
  },

  about: {
    paragraphs: [
      "I'm a full stack developer and work mostly on web development: back-end in Node, front-end in React and Postgres for the database. Lately I've been learning Rust, out of curiosity and because of related demands at work.",
      "My programming foundation was built before the current AI era, so no, I don't depend on AI to write code, but I do use an AI CLI (Claude) at work to build projects.",
      'I like sharing experiences and knowledge, so feel free to get in touch.',
    ],
  },

  experience: {
    current: 'Current',
    promoted: 'promotion',
    blackHole:
      'ASCII animation of a black hole: a ring of light around a shadow, with a disk of orange gas swirling around it.',
    blackHoleCredit: 'ASCII black hole by',
  },

  cases: {
    intro:
      'Some of the work done at HSP, told as problem, solution and result. Only what can be published: no internal screenshots or data.',
    problem: 'problem',
    solution: 'solution',
    result: 'result',
    benchmark: 'benchmark · before and after',
    less: 'less',
    example: 'example run',
    readMore: 'read the full case',
    close: 'Close',
  },

  now: {
    intro:
      "What I'm up to this month. It changes often, so the date beside it says how out of date it is.",
    updated: 'Updated {date}',
    githubTitle: 'GitHub activity',
    githubLink: '[ See profile ]',
    range: 'Last year, up to {date}',
    total: 'Contributions',
    activeDays: 'Active days',
    longestStreak: 'Longest streak',
    days: { one: 'day', other: 'days' },
    less: 'Less',
    more: 'More',
    dayTitle: '{date} · {count}',
  },

  skills: {
    tierPro: 'Professional',
    tierProDescription: 'I work with this skill actively.',
    tierSecondary: 'Secondary',
    tierSecondaryDescription: "I've used it in personal projects or studied it.",
    legendLabel: 'What the levels mean',
    listLabel: 'Skill list',
  },

  projects: {
    details: '[ See details ]',
    inProgress: 'In progress',
    openSource: 'Open source',
    openGithub: '[ Open on GitHub ]',
    previous: 'Previous project',
    next: 'Next project',
    mediaPrevious: 'Previous image',
    mediaNext: 'Next image',
    mediaGoTo: 'Image {current} of {total}',
    close: 'Close',
    counter: '{current} / {total}',
    readMore: '[ + read more ]',
    readLess: '[ − read less ]',
    movedNote: 'My projects.',
    orbitLabel:
      'ASCII animation of the projects as planets orbiting a star. Hover a planet to see its name and click to open the project.',
    movedLink: '[ cd ~/projects → ]',
    pageTitle: 'Projects — zelph',
    pageDescription:
      'Projects by zelph: desktop apps in Rust and Tauri, a Spring Boot API and exercises in C and Python.',
    back: '[ ← cd ~ ]',
    listLabel: 'Project list',
    listHint: 'Hover to peek, click to open. ↑ ↓ to move.',
    idleCount: '{total} projects found.',
    idlePointer: 'Pick one from the list.',
    idleTouch: 'Tap a project above.',
  },

  certificates: {
    intro:
      'The formal foundation and the courses that were truly worth the time.',
    kinds: {
      degree: 'Degree',
      course: 'Course',
      certification: 'Certification',
    },
    openCertificate: '[ Open certificate ]',
    certNote: 'Certificate available',
    noCert: 'No certificate published',
    enlarge: 'Enlarge certificate',
    shelfLabel:
      'Animated ASCII bookshelf: each study is a coloured book; hover to pull it out and click to open it just below',
    book: {
      kind: 'type',
      year: 'year',
      hours: 'hours',
      issuer: 'issuer',
      hint: '‹ pull another book off the shelf ›',
      tabs: 'Studies on the shelf',
    },
    close: 'Close',
  },

  dock: {
    consoleOpen: 'Console',
    consoleClose: 'Close console',
    actionsOpen: "Let's talk",
    actionsClose: 'Close',
    contactMe: 'Get in touch',
    downloadCv: 'Download resume',
  },

  terminal: {
    title: 'visitor@portfolio — zsh',
    placeholder: 'Type help · tab completes · ↑ repeats',
    prompt: 'visitor@portfolio:~$',
    close: 'Close console',
    boot: [
      'portfolio-cli v2.0 — session started',
      'Type `help` to list the available commands.',
      'Tab completes, ↑ and ↓ walk the history.',
    ],
    helpTitle: 'Commands',
    helpHint: 'Not everything that runs here shows up on this list.',
    commands: {
      help: 'List the commands',
      whoami: 'Who I am',
      neofetch: 'System summary',
      skills: 'Skills and the level of each',
      projects: 'List the projects',
      open: 'Open a project card',
      certs: 'List the studies and certificates',
      cert: 'Open a certificate',
      timeline: 'The career so far',
      // now: "What I'm doing now", // comando desativado junto com a seção "agora"
      contact: 'Contact channels',
      copy: 'Copy a contact',
      cv: 'Download the resume',
      goto: 'Scroll to a section',
      lang: 'Switch language',
      snake: 'Play snake',
      history: 'Previous commands',
      clear: 'Clear the terminal',
      exit: 'Close the console',
    },
    whoami: [
      'Full stack dev focused on Node and Postgres, with React on the front-end.',
      'I like ASCII art, terminals and things that run on their own.',
    ],
    neofetchRole: 'Junior full stack dev',
    neofetchLabels: {
      host: 'Host',
      role: 'Role',
      location: 'Location',
      stack: 'Stack',
      projects: 'Projects',
      certs: 'Studies',
      language: 'Language',
      uptime: 'Uptime',
    },
    skillsTierPro: 'Professional',
    skillsTierProList: '  React · Node.js · PostgreSQL · Git · Docker · Rust',
    skillsTierSecondary: 'Secondary',
    skillsTierSecondaryList: '  Java · Python · Spring Boot · C',
    projectsTitle: 'Projects',
    projectsWip: 'In progress',
    projectsHint: 'Run `open <id>` or `open <n>` to bring up the card.',
    certsTitle: 'Studies',
    certsHint: 'Run `cert <id>` or `cert <n>` to open it.',
    timelineTitle: 'Career',
    nowTitle: 'Now',
    nowUpdated: 'Updated {date}',
    contactTitle: 'Contact',
    opening: 'Opening {name}...',
    unknownProject: 'Unknown project. Run `projects` for the list.',
    unknownCertificate: 'Unknown certificate. Run `certs` for the list.',
    copyUsage: 'Usage: copy <id> — available: {targets}',
    copyUnknown: 'Unknown target. Run `contact` for the channels.',
    copyDone: '{target} copied to the clipboard.',
    copyFailed: 'Could not reach the clipboard.',
    cvDownloading: 'Downloading the resume...',
    goingTo: 'Going to #{section}...',
    unknownSection: 'Unknown section. Use: {sections}',
    langCurrent: 'Current language: {locale}',
    langUsage: 'Usage: lang <id> — available: {locales}',
    langAlready: 'The site is already in that language.',
    langUnknown: 'Unknown language.',
    langSwitching: 'Switching to {locale}...',
    historyTitle: 'History',
    historyEmpty: 'No commands yet.',
    notFound: 'Command not found: {command} — try `help`',
    tetris: [
      'Tetris found in the footer.',
      'It has been playing itself since the first deploy, waiting to be noticed.',
    ],
    bonfireLit: 'Bonfire lit.',
    praise: '\\[T]/ praise the sun',
    matrixStop: 'Any key to exit',
    matrixHint: 'Wake up, Neo...',
    snake: {
      intro: 'Snake loaded. Esc gives you the console back.',
      label: 'Snake game',
      score: 'Score {score}',
      best: 'Best {best}',
      ready: 'Arrows, WASD or swipe to start',
      controls: 'Arrows / WASD · Esc to exit',
      paused: 'Paused — click the board to resume',
      over: 'Game over — {score} pts · Enter to play again',
      exit: 'Exit ✕',
      result: 'Snake closed with {score} pts.',
    },
    sudoDenied: 'Visitor is not in the sudoers file. This incident will be reported.',
    sudoGranted: [
      'Permission granted.',
      'Opening the contact channel — the hard part is yours now.',
    ],
  },

  footer: {
    note: 'Made with care, attention and personality :)',
    location: 'Joinville — SC',
  },

  notFound: {
    title: 'Page not found',
    message: "This page doesn't exist.",
    back: '[ Back to the start ]',
  },

  a11y: {
    switchLanguage: 'Switch language to {language}',
    grass: 'Animated ASCII landscape: grass bending in the wind, a lone pine on a hill and fireflies',
    coffee: 'Animated ASCII art cup of coffee, its steam pushed by the cursor',
    contributions: '{total} GitHub contributions in the last year',
    logo: '{name} logo in 3D ASCII',
    skipToContent: 'Skip to content',
  },
}
