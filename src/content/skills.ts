import type { Skill } from './types'

const icon = (name: string) => `/icons/${name}.svg`

/**
 * Order matters: the wheel, the marquee and the terminal `skills` output all
 * read this list top to bottom.
 *
 * TODO: some blurbs name a project that should link to its own card. The
 * open card lives in ProjectsSection's local `openIndex`, so a trigger from
 * this section needs shared state (or a URL hash) first, and keyboard-fix is
 * not in PROJECTS yet. Entries carrying such a name are marked with their
 * own TODO.
 */
export const SKILLS: readonly Skill[] = [
  {
    id: 'react',
    name: 'React',
    tier: 'pro',
    visual: { kind: 'ascii', logo: 'react' },
    marqueeIcon: icon('react'),
    note: { pt: 'Front-end', en: 'Front-end' },
    blurb: {
      pt: [
        'Minha principal skill front-end, usada no trabalho e diariamente nos meus projetos secundários.',
        'Crio páginas bem estruturadas, otimizadas e responsivas com SCSS ou Tailwind (como esta).',
      ],
      en: [
        'My main front-end skill, used at work and daily on my side projects.',
        'I build well-structured, optimized and responsive pages with SCSS or Tailwind (like this one).',
      ],
    },
  },
  {
    id: 'node',
    name: 'Node.js',
    tier: 'pro',
    visual: { kind: 'ascii', logo: 'node' },
    marqueeIcon: icon('nodejs'),
    note: { pt: 'Back-end', en: 'Back-end' },
    blurb: {
      pt: [
        'Minha skill profissional em back-end: uso bastante no trabalho, porém não é a primeira que penso na hora de fazer um projeto secundário.',
      ],
      en: [
        'My professional back-end skill: I use it a lot at work, but it is not the first one I think of when starting a side project.',
      ],
    },
  },
  {
    id: 'postgresql',
    name: 'PostgreSQL',
    tier: 'pro',
    visual: { kind: 'icon', src: icon('postgresql') },
    marqueeIcon: icon('postgresql'),
    note: { pt: 'Dados', en: 'Data' },
    blurb: {
      pt: [
        'Uso no trabalho e, sempre que necessário, nos meus projetos pessoais.',
        'Prefiro ele ao MySQL por performance e extensibilidade.',
        'Recomendo dar uma olhada no site: https://youjustneedpostgres.com/',
      ],
      en: [
        'I use it at work and, whenever needed, on my personal projects.',
        'I prefer it over MySQL for performance and extensibility.',
        'I recommend taking a look at this site: https://youjustneedpostgres.com/',
      ],
    },
  },
  {
    id: 'git',
    name: 'Git',
    tier: 'pro',
    visual: { kind: 'ascii', logo: 'git' },
    marqueeIcon: icon('git'),
    note: { pt: 'Versionamento', en: 'Versioning' },
    blurb: {
      pt: [
        'Já resolvi muitos problemas com branches no GitHub.',
        'No meu trabalho produzi workflows para automatizar processos, como sistemas de CI/CD.',
      ],
      en: [
        'I have solved many branch problems on GitHub.',
        'At work I have built workflows to automate processes, such as CI/CD pipelines.',
      ],
    },
  },
  {
    id: 'docker',
    name: 'Docker',
    tier: 'pro',
    visual: { kind: 'icon', src: icon('docker') },
    marqueeIcon: icon('docker'),
    note: { pt: 'Infra', en: 'Infra' },
    blurb: {
      pt: [
        'Uso no dia a dia para garantir que o projeto seja o mesmo em qualquer máquina, sem depender do sistema operacional. Com os workflows de CI/CD que montei, essa garantia continua valendo fora da minha máquina.',
      ],
      en: [
        'I use it every day to make sure the project is the same on any machine, regardless of the operating system. With the CI/CD workflows I have built, that guarantee holds outside my own machine.',
      ],
    },
  },
  {
    id: 'rust',
    name: 'Rust',
    tier: 'pro',
    visual: { kind: 'ascii', logo: 'rust' },
    marqueeIcon: icon('rust'),
    note: { pt: 'Serviços', en: 'Services' },
    blurb: {
      pt: [
        'Uso no trabalho para construir serviços que rodam à parte da aplicação principal.',
        'Sigo estudando bastante a linguagem e planejo usar muito nos meus projetos pessoais.',
        'Acredito que Rust tem muito futuro: vi no trabalho a diferença que ela faz em desempenho e uso de memória, e por isso quero me aprofundar cada vez mais nela.',
      ],
      en: [
        'I use it at work to build services that run alongside the main application.',
        'I keep studying the language a lot and plan to use it heavily on my personal projects.',
        'I believe Rust has a bright future: at work I have seen the difference it makes in performance and memory usage, which is why I want to keep going deeper into it.',
      ],
    },
  },
  {
    id: 'java',
    name: 'Java',
    tier: 'secondary',
    visual: { kind: 'icon', src: icon('java') },
    marqueeIcon: icon('java'),
    note: { pt: 'Back-end', en: 'Back-end' },
    blurb: {
      pt: [
        'Já usei bastante em projetos pessoais. Foi a primeira linguagem em que me aprofundei de verdade para conseguir meu primeiro emprego na área.',
        'Foi ela quem estruturou toda a base de programação orientada a objetos que sei hoje, e isso me ajudou a aprender diversas outras linguagens e a pensar de forma estruturada.',
      ],
      en: [
        'I have used it a lot on personal projects. It was the first language I really went deep into, to land my first job in the field.',
        'It built the whole object-oriented foundation I have today, and that helped me pick up several other languages and think in a structured way.',
      ],
    },
  },
  {
    id: 'python',
    name: 'Python',
    tier: 'secondary',
    visual: { kind: 'icon', src: icon('python') },
    marqueeIcon: icon('python'),
    note: { pt: 'Fundamentos', en: 'Fundamentals' },
    blurb: {
      pt: [
        'Foi a linguagem que me introduziu ao mundo da programação. Aprendi nela todos os conceitos básicos e usei em alguns projetos pessoais, como jogos e atividades da escola e da faculdade.',
      ],
      en: [
        'The language that introduced me to the world of programming. I learned all the basic concepts with it and used it on a few personal projects, like games and school and college assignments.',
      ],
    },
  },
  {
    id: 'spring-boot',
    name: 'Spring Boot',
    tier: 'secondary',
    visual: { kind: 'icon', src: icon('spring') },
    marqueeIcon: icon('spring'),
    note: { pt: 'Back-end', en: 'Back-end' },
    // TODO: link `dscommerce` to its card.
    blurb: {
      pt: [
        'Primeiro framework que aprendi. Me aprofundei ao ponto de construir um back-end sólido com ele, como o DSCommerce, e foi nele que aprendi API REST, métodos HTTP e até otimização de queries.',
      ],
      en: [
        'The first framework I learned. I went deep enough to build a solid back-end with it, like DSCommerce, and it is where I learned REST APIs, HTTP methods and even query optimization.',
      ],
    },
  },
  {
    id: 'c',
    name: 'C',
    tier: 'secondary',
    visual: { kind: 'ascii', logo: 'c' },
    marqueeIcon: icon('c'),
    note: { pt: 'Fundamentos', en: 'Fundamentals' },
    // TODO: link `filter` and keyboard-fix (not in PROJECTS yet) to their cards.
    blurb: {
      pt: [
        'Muitos cursos que fiz (CS50x é um exemplo) usaram essa linguagem para ensinar lógica de programação.',
        'Já fiz alguns projetos pessoais em C, como um aplicador de filtros simples em imagens e um programa de remapeamento de teclas para meu teclado quebrado.',
      ],
      en: [
        'Many courses I took (CS50x being one) used it to teach programming logic.',
        'I have built a few personal projects in C, such as a simple image filter tool and a key-remapping program for my broken keyboard.',
      ],
    },
  },
]
