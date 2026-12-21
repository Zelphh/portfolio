import type { Localized } from '@/i18n/config'

/** Which animation a case is drawn with (see `@/lib/ascii/cases`). */
export type CaseArtName = 'stream' | 'release' | 'pipeline'

/**
 * One before/after pair. Values are numbers in `unit` so the bars can be
 * scaled against each other; `display` is what gets printed beside them.
 */
export interface CaseMeasure {
  readonly id: string
  readonly label: Localized<string>
  readonly before: { readonly value: number; readonly display: string }
  readonly after: { readonly value: number; readonly display: string }
}

export interface CaseStudy {
  readonly id: string
  readonly company: string
  readonly title: Localized<string>
  /** One short paragraph on the card. The rest waits behind "read more". */
  readonly summary: Localized<string>
  /** Two or three headline numbers drawn big on the card. */
  readonly highlights?: Localized<readonly { readonly value: string; readonly label: string }[]>
  /** Animation on the card and at the top of the dialog. */
  readonly art: CaseArtName
  /** Screen-reader description of that animation. */
  readonly artLabel: Localized<string>
  readonly problem: Localized<string>
  readonly solution: Localized<string>
  readonly result: Localized<string>
  readonly stack: readonly string[]
  /** Names of the two sides of every measure, e.g. Python and Rust. */
  readonly sides?: { readonly before: string; readonly after: string }
  readonly measures?: readonly CaseMeasure[]
  /** How the numbers were taken, printed small under the bars. */
  readonly method?: Localized<string>
  /** Illustrative terminal lines, drawn in a small console block. */
  readonly console?: Localized<readonly string[]>
  /** Public pages about the work: the thing itself, a post about it. */
  readonly links?: readonly { readonly label: Localized<string>; readonly href: string }[]
}

/**
 * Work done at a job, told as problem → solution → result. Only what the
 * company cleared for publishing goes here: no internal screenshots, names
 * or data.
 */
export const CASES: readonly CaseStudy[] = [
  {
    id: 'excel-rust',
    company: 'HSP Software',
    title: {
      pt: 'Exportações Excel reescritas em Rust',
      en: 'Excel exports rewritten in Rust',
    },
    summary: {
      pt: 'Reescrevi em Rust, com streaming, o serviço que gera planilhas Excel a partir do banco. Em vez de guardar a consulta inteira na memória, cada linha vai direto para o arquivo.',
      en: 'I rewrote in Rust, with streaming, the service that builds Excel sheets from the database. Instead of holding the whole query in memory, each row goes straight to the file.',
    },
    highlights: {
      pt: [
        { value: '73×', label: 'menos memória no pico' },
        { value: '6,5×', label: 'mais rápido no maior cenário' },
        { value: '1M+', label: 'linhas por exportação' },
      ],
      en: [
        { value: '73×', label: 'less peak memory' },
        { value: '6.5×', label: 'faster in the largest scenario' },
        { value: '1M+', label: 'rows per export' },
      ],
    },
    art: 'stream',
    artLabel: {
      pt: 'Animação em ASCII de duas exportações lado a lado: no Python as linhas enchem um buffer de memória antes de ir para o arquivo; no Rust elas vão direto, e o medidor de memória quase não se mexe.',
      en: 'ASCII animation of two exports side by side: in Python the rows fill a memory buffer before reaching the file; in Rust they go straight through and the memory meter barely moves.',
    },
    problem: {
      pt: 'O serviço que gerava arquivos Excel a partir de consultas ao banco era em Python. Ele mantinha o resultado inteiro da consulta em memória e demorava para concluir exportações grandes.',
      en: 'The service that built Excel files from database queries was written in Python. It held the whole query result in memory and was slow to finish large exports.',
    },
    solution: {
      pt: 'Reescrevi o serviço em Rust com processamento em streaming: cada linha é escrita no arquivo assim que é lida do banco, sem guardar o resultado completo.',
      en: 'I rewrote the service in Rust with streaming: each row is written to the file as soon as it is read from the database, without holding the full result.',
    },
    result: {
      pt: 'Numa exportação de mais de 1 milhão de linhas (um .xlsx de ~114 MB), o pico de memória caiu de ~654 MB para ~9 MB e o tempo de CPU ficou de 4,2 a 5,9 vezes menor.',
      en: 'On an export of over 1 million rows (a ~114 MB .xlsx), peak memory dropped from ~654 MB to ~9 MB and CPU time was 4.2 to 5.9 times lower.',
    },
    stack: ['Rust', 'Python', 'Streaming', 'SQL'],
    sides: { before: 'python', after: 'rust' },
    measures: [
      {
        id: 'peak-memory',
        label: { pt: 'pico de memória', en: 'peak memory' },
        before: { value: 654, display: '~654 MB' },
        after: { value: 9, display: '~9 MB' },
      },
      {
        id: 'idle-memory',
        label: { pt: 'memória em repouso', en: 'idle memory' },
        before: { value: 78, display: '~78 MB' },
        after: { value: 5, display: '~5 MB' },
      },
      {
        id: 'time-a',
        label: { pt: 'tempo · cenário A', en: 'time · scenario A' },
        before: { value: 780, display: '~13 min' },
        after: { value: 120, display: '~2 min' },
      },
      {
        id: 'time-b',
        label: { pt: 'tempo · cenário B', en: 'time · scenario B' },
        before: { value: 150, display: '~2,5 min' },
        after: { value: 48, display: '~48 s' },
      },
    ],
    method: {
      pt: 'Mesma consulta nas duas versões, uma execução por configuração. Valores aproximados, que descrevem os cenários medidos.',
      en: 'Same query on both versions, one run per configuration. Values are approximate and describe the measured scenarios.',
    },
  },
  {
    id: 'release-tool',
    company: 'HSP Software',
    title: {
      pt: 'Automação de releases',
      en: 'Release automation',
    },
    summary: {
      pt: 'Uma ferramenta em Rust que lê os commits, calcula a próxima versão e escreve o changelog. O mesmo fluxo de release para projetos de stacks diferentes.',
      en: 'A Rust tool that reads the commits, works out the next version and writes the changelog. The same release flow for projects on different stacks.',
    },
    highlights: {
      pt: [
        { value: '1', label: 'fluxo para todas as stacks' },
        { value: '0', label: 'versões escolhidas na mão' },
      ],
      en: [
        { value: '1', label: 'flow for every stack' },
        { value: '0', label: 'versions picked by hand' },
      ],
    },
    art: 'release',
    artLabel: {
      pt: 'Animação em ASCII de commits atravessando uma linha de release; a cada feat, fix ou mudança que quebra compatibilidade, o número da versão sobe.',
      en: 'ASCII animation of commits crossing a release line; with every feat, fix or breaking change, the version number goes up.',
    },
    problem: {
      pt: 'Cada projeto, com uma stack diferente, tinha seu próprio jeito de versionar e escrever changelog.',
      en: 'Each project, on a different stack, had its own way of versioning and writing a changelog.',
    },
    solution: {
      pt: 'Criei uma ferramenta em Rust que lê os commits no padrão Conventional Commits, calcula a próxima versão semântica e gera o changelog.',
      en: 'I built a Rust tool that reads commits in the Conventional Commits format, works out the next semantic version and writes the changelog.',
    },
    result: {
      pt: 'Um fluxo de release só, igual em todos os projetos, sem decidir versão na mão.',
      en: 'One release flow, the same across every project, with no version picked by hand.',
    },
    stack: ['Rust', 'Conventional Commits', 'SemVer', 'CI/CD'],
    console: {
      pt: [
        '$ release',
        '  feat: exportação em streaming',
        '  fix: cabeçalho duplicado',
        '  chore: atualiza dependências',
        '→ 1.4.2 → 1.5.0',
        '→ CHANGELOG.md atualizado',
      ],
      en: [
        '$ release',
        '  feat: streaming export',
        '  fix: duplicated header',
        '  chore: update dependencies',
        '→ 1.4.2 → 1.5.0',
        '→ CHANGELOG.md updated',
      ],
    },
  },
  {
    id: 'company-site',
    company: 'HSP Software',
    title: {
      pt: 'Site institucional da HSP',
      en: "HSP's company website",
    },
    summary: {
      pt: 'Reformulei em Next.js o site institucional da empresa. Os conceitos foram definidos junto com a gerência; eu implementei o código, incluindo as animações do hero, e cuidei da publicação.',
      en: "I rebuilt the company's website in Next.js. The concepts were worked out together with management; I wrote the code, hero animations included, and handled the publishing.",
    },
    art: 'pipeline',
    artLabel: {
      pt: 'Animação em ASCII de dados soltos de hospital que chegam pelas laterais e descem pelo centro, atravessando três camadas empilhadas: agregar, tratar e predizer. Cada dado que sai da última vira um alerta de previsão, como a ocupação da UTI amanhã.',
      en: 'ASCII animation of loose hospital data coming in from the sides and dropping down the middle through three stacked layers: aggregate, clean and predict. Each piece that leaves the last one becomes a forecast alert, such as ICU occupancy tomorrow.',
    },
    problem: {
      pt: 'O site institucional antigo não seguia o padrão que a empresa queria para se apresentar.',
      en: 'The old company website did not follow the standard the company wanted for presenting itself.',
    },
    solution: {
      pt: 'Os conceitos do novo site foram definidos em conjunto com a gerência. Eu implementei tudo em Next.js, incluindo o hero, em que dados soltos do hospital passam pelas etapas de agregar, tratar e predizer, e fiz toda a publicação.',
      en: 'The concepts for the new site were worked out together with management. I built all of it in Next.js, including the hero, where loose hospital data goes through aggregating, cleaning and predicting, and did all of the publishing.',
    },
    result: {
      pt: 'O site novo está no ar em hspsoftware.com.br, no padrão definido pela empresa, que o apresentou num post no LinkedIn.',
      en: 'The new site is live at hspsoftware.com.br, in the standard the company set, and the company presented it in a LinkedIn post.',
    },
    stack: ['Next.js', 'React'],
    links: [
      { label: { pt: 'hspsoftware.com.br', en: 'hspsoftware.com.br' }, href: 'https://hspsoftware.com.br/' },
      { label: { pt: 'post da HSP no LinkedIn', en: "HSP's post on LinkedIn" }, href: 'https://lnkd.in/p/d6xaf6Kd' },
    ],
  },
]
