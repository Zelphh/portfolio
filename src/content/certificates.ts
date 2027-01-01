import type { Certificate } from './types'

/**
 * Order is the shelf: the books stand left to right in this order, and the
 * first one is the book lying open underneath when the section loads.
 */
export const CERTIFICATES: readonly Certificate[] = [
  {
    id: 'udesc-ads',
    spine: 'ADS',
    kind: 'degree',
    issuer: 'UDESC — Universidade do Estado de Santa Catarina',
    year: '2024 → 2027',
    icon: '/icons/graduation.svg',
    logo: '/logos/udesc.png',
    name: {
      pt: 'Análise e desenvolvimento de sistemas',
      en: 'Systems analysis and development',
    },
    summary: {
      pt: 'Graduação em andamento: algoritmos, estrutura de dados, banco relacional, engenharia de software e redes.',
      en: 'Degree in progress: algorithms, data structures, relational databases, software engineering and networks.',
    },
    story: {
      pt: [
        'Graduação tecnológica na Universidade do Estado de Santa Catarina (UDESC), em andamento. A grade cobre a base teórica do que não se aprende só na prática: complexidade de algoritmo, estrutura de dados, modelagem relacional, engenharia de software e redes.',
        'É onde a teoria encosta no que eu já faço todo dia. Apesar de ter diversas matérias que poderiam ser consideradas "pré-históricas" hoje, ainda assim é um ótimo lugar para rever conceitos e aprender as coisas mais a fundo, algo que a gente tende a não fazer no dia a dia profissional.',
      ],
      en: [
        'Technology degree at the Santa Catarina State University (UDESC), in progress. The curriculum covers the theoretical foundation you do not learn from practice alone: algorithmic complexity, data structures, relational modeling, software engineering and networks.',
        'This is where theory meets what I already do every day. Although several subjects could be considered "prehistoric" today, it is still a great place to revisit concepts and learn things in more depth, something we tend not to do in our day-to-day professional work.',
      ],
    },
    topics: {
      pt: ['Algoritmos', 'Estrutura de dados', 'Banco de dados', 'Engenharia de software', 'Redes'],
      en: ['Algorithms', 'Data structures', 'Databases', 'Software engineering', 'Networks'],
    },
  },
  {
    id: 'cs50x',
    spine: 'CS50X',
    kind: 'course',
    issuer: 'Harvard University (CS50)',
    year: '2025',
    hours: '24h',
    icon: '/icons/terminal.svg',
    url: 'https://cs50.harvard.edu/certificates/5f5ac8da-16c8-49d3-894c-023d9845a481',
    image: '/certificates/cs50x.jpg',
    imageAspect: '1600 / 1131',
    name: {
      pt: 'CS50x',
      en: 'CS50x',
    },
    summary: {
      pt: 'Dez semanas com atividades práticas e um projeto final, de C a Python, SQL e desenvolvimento web. A base mais purista de algoritmos e estrutura de dados que eu já tive.',
      en: 'Ten weeks of problem sets and a final project, from C to Python, SQL and web development. The most purist foundation in algorithms and data structures I have ever had.',
    },
    story: {
      pt: [
        'Dez semanas com atividades práticas e um projeto final, de C a Python, SQL e desenvolvimento web. A base mais purista de algoritmos e estrutura de dados que eu já tive. Recomendaria com confiança até mesmo para programadores já experientes.',
        'As atividades práticas são extremamente criativas e desafiadoras: forçam você a entender de fato o assunto da semana, com um contexto interativo, lógico e que faz sentido.',
      ],
      en: [
        'Ten weeks of problem sets and a final project, from C to Python, SQL and web development. The most purist foundation in algorithms and data structures I have ever had. I would confidently recommend it even to experienced programmers.',
        'The problem sets are extremely creative and challenging: they force you to really understand the topic of the week, within an interactive, logical context that makes sense.',
      ],
    },
    topics: {
      pt: ['C', 'Python', 'SQL', 'Flask', 'Big-O'],
      en: ['C', 'Python', 'SQL', 'Flask', 'Big-O'],
    },
  },
  {
    id: 'java-spring-professional',
    spine: 'SPRING',
    kind: 'course',
    issuer: 'DevSuperior',
    year: '2024',
    hours: '120h',
    icon: '/icons/spring.svg',
    url: 'https://devsuperior.club/c/5-207',
    image: '/certificates/java-spring-professional.png',
    imageAspect: '1807 / 1019',
    name: {
      pt: 'Java Spring Professional',
      en: 'Java Spring Professional',
    },
    summary: {
      pt: 'REST API, modelagem de domínio, ORM com JPA, camadas, tratamento de exceções, validação e autenticação com OAuth2 e JWT.',
      en: 'REST API, domain modeling, ORM with JPA, layers, exception handling, validation and authentication with OAuth2 and JWT.',
    },
    story: {
      pt: [
        'REST API, modelagem de domínio, ORM com JPA, camadas, tratamento de exceções, validação de dados, otimização de consultas SQL e JPQL, OAuth2 e JWT.',
        'Foi também meu primeiro contato com autenticação stateless: tokens, claims, expiração e refresh. Foi ali que comecei a entender autenticação de verdade.',
      ],
      en: [
        'REST API, domain modeling, ORM with JPA, layers, exception handling, data validation, SQL and JPQL query optimization, OAuth2 and JWT.',
        'It was also my first contact with stateless authentication: tokens, claims, expiry and refresh. That is where I started to truly understand authentication.',
      ],
    },
    topics: {
      pt: ['JPA', 'Hibernate', 'JPQL', 'OAuth2', 'JWT'],
      en: ['JPA', 'Hibernate', 'JPQL', 'OAuth2', 'JWT'],
    },
  },
  {
    id: 'english-c2',
    spine: 'C2',
    kind: 'certification',
    issuer: 'EF SET',
    year: '2026',
    icon: '/icons/book.svg',
    url: 'https://cert.efset.org/pt/2poH7L',
    image: '/certificates/ef-set.jpg',
    imageAspect: '1200 / 1697',
    previewAspect: '1200 / 880',
    name: {
      pt: 'Inglês — Proficiência C2',
      en: 'English — C2 proficiency',
    },
    summary: {
      pt: 'Nível C2 do Quadro Europeu Comum em leitura e compreensão oral: documentação e conteúdo técnico sem camada de tradução no meio.',
      en: 'C2 on the Common European Framework in reading and listening: documentation and technical content with no translation layer in between.',
    },
    story: {
      pt: [
        'EF SET com 73/100, nível C2 do Quadro Europeu Comum de Referência, usuário proficiente. Leitura com 74 e compreensão oral com 71.',
        'Cresci consumindo conteúdo em inglês, por isso hoje em dia a escuta e a leitura são algo fluido para mim.',
        'Consigo manter uma conversa em inglês com tranquilidade, tanto na fala quanto na escrita, e sigo praticando para evoluir cada vez mais nesses dois pontos.',
      ],
      en: [
        'EF SET score of 73/100, C2 on the Common European Framework of Reference — the top of the scale, proficient user. Reading scored 74 and listening 71.',
        'I grew up consuming content in English, so nowadays listening and reading just flow for me.',
        'I can comfortably hold a conversation in English, both spoken and written, and I keep practicing to get even better at both.',
      ],
    },
    topics: {
      pt: ['Leitura', 'Compreensão oral', 'Documentação técnica'],
      en: ['Reading', 'Listening', 'Technical documentation'],
    },
  },
]
