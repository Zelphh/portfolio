/** Single source of truth for identity, URLs and analytics-free metadata. */
export const SITE = {
  name: 'zelph',
  fullName: 'Matheus Melle Tártari',
  email: 'matheus.tartari@gmail.com',
  /** Absolute origin, used for canonical URLs and Open Graph tags. */
  url: 'https://zelph.dev',
  location: 'Joinville — SC',
  /** GitHub username, for the contribution graph. */
  github: 'Zelphh',
  startYear: 2026,
  /**
   * Served from `public/`, one per language; the `cv` command and quick action
   * download the one matching the page, saved under `filename`.
   */
  resume: {
    pt: { href: '/curriculo.pdf', filename: 'matheus-tartari-curriculo.pdf' },
    en: { href: '/resume.pdf', filename: 'matheus-tartari-resume.pdf' },
  },
} as const

export const LOGO_MARK = '>_'
