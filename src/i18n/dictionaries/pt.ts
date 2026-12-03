import type { Dictionary } from '../types'

export const pt: Dictionary = {
  meta: {
    title: 'zelph — Desenvolvedor full stack',
    description:
      'Portfólio de zelph: Node, React e Postgres, com ASCII art animada e um terminal que responde. Projetos, estudos e contato.',
    ogAlt: 'Português',
  },

  nav: {
    sobre: 'Sobre',
    experiencia: 'Experiência',
    cases: 'Cases',
    skills: 'Skills',
    projetos: 'Projetos',
    certificados: 'Estudos',
    // agora: 'Agora', // seção desativada por enquanto
    contato: 'Contato',
  },

  hero: {
    welcome: '~/ bem-vindo',
    greetings: {
      morning: 'Bom dia,',
      afternoon: 'Boa tarde,',
      evening: 'Boa noite,',
    },
    epithets: [
      'curioso',
      'fera',
      'pessoa',
      'amigo?',
      'viajante',
      // 'visitante',
    ],
    paragraph:
      'Bem-vindo ao meu site. Aqui eu compartilho o que construo, o que ando aprendendo e quaisquer outras coisas que eu ache interessantes.',
    cta: { projects: 'ver projetos', contact: 'falar comigo' },
    photoAlt: 'Foto de Matheus Tartari, o Zelph',
  },

  sections: {
    sobre: 'Sobre',
    experiencia: 'Experiência',
    cases: 'Cases',
    skills: 'Skills',
    projetos: 'Projetos',
    certificados: 'Estudos',
    // agora: 'Agora', // seção desativada por enquanto
    contato: 'Contato',
  },

  about: {
    paragraphs: [
      'Sou desenvolvedor full stack e trabalho principalmente com programação web: back-end em Node, front-end em React e banco em Postgres. Ultimamente venho aprendendo Rust, por curiosidade e por demandas relacionadas ao trabalho.',
      'Minha base na programação foi construída antes da atual era da IA, então não, não sou dependente de IA para criar código, mas uso uma CLI de IA (Claude) no trabalho para desenvolver projetos.',
      'Gosto de compartilhar experiências e conhecimentos, então sinta-se à vontade para entrar em contato.',
    ],
  },

  experience: {
    current: 'Atual',
    promoted: 'promoção',
    blackHole:
      'Animação em ASCII de um buraco negro: um anel de luz em volta de uma sombra, com um disco de gás laranja girando ao redor.',
    blackHoleCredit: 'buraco negro em ASCII por',
  },

  cases: {
    intro:
      'Alguns trabalhos feitos na HSP, contados como problema, solução e resultado. Só o que pode ser publicado: sem prints nem dados internos.',
    problem: 'problema',
    solution: 'solução',
    result: 'resultado',
    benchmark: 'benchmark · antes e depois',
    less: 'menos',
    example: 'exemplo de uso',
    readMore: 'ver case completo',
    close: 'Fechar',
  },

  now: {
    intro:
      'O que estou fazendo esse mês. Muda com frequência, então a data ao lado diz há quanto tempo está desatualizado.',
    updated: 'Atualizado em {date}',
    githubTitle: 'Atividade no GitHub',
    githubLink: '[ Ver perfil ]',
    range: 'Último ano, até {date}',
    total: 'Contribuições',
    activeDays: 'Dias ativos',
    longestStreak: 'Maior sequência',
    days: { one: 'dia', other: 'dias' },
    less: 'Menos',
    more: 'Mais',
    dayTitle: '{date} · {count}',
  },

  skills: {
    tierPro: 'Profissional',
    tierProDescription: 'Trabalho ativamente com a skill.',
    tierSecondary: 'Secundária',
    tierSecondaryDescription: 'Já usei em projetos pessoais ou estudei sobre.',
    legendLabel: 'O que os níveis significam',
    listLabel: 'Lista de skills',
  },

  projects: {
    details: '[ Ver detalhes ]',
    inProgress: 'Em andamento',
    openSource: 'Código aberto',
    openGithub: '[ Abrir no GitHub ]',
    previous: 'Projeto anterior',
    next: 'Próximo projeto',
    mediaPrevious: 'Imagem anterior',
    mediaNext: 'Próxima imagem',
    mediaGoTo: 'Imagem {current} de {total}',
    close: 'Fechar',
    counter: '{current} / {total}',
    readMore: '[ + ver mais ]',
    readLess: '[ − ver menos ]',
    movedNote: 'Meus projetos.',
    movedLink: '[ cd ~/projects → ]',
    orbitLabel:
      'Animação em ASCII com os projetos como planetas orbitando uma estrela. Passe o mouse num planeta para ver o nome e clique para abrir o projeto.',
    pageTitle: 'Projetos — zelph',
    pageDescription:
      'Os projetos de zelph: apps de desktop em Rust e Tauri, uma API em Spring Boot e exercícios em C e Python.',
    back: '[ ← cd ~ ]',
    listLabel: 'Lista de projetos',
    listHint: 'Passe o mouse para espiar, clique para abrir. ↑ ↓ navegam.',
    idleCount: '{total} projetos encontrados.',
    idlePointer: 'Escolha um na lista ao lado.',
    idleTouch: 'Toque em um projeto acima.',
  },

  certificates: {
    intro:
      'A base formal e os cursos que realmente valeram o tempo gasto.',
    kinds: {
      degree: 'Graduação',
      course: 'Curso',
      certification: 'Certificação',
    },
    openCertificate: '[ Abrir certificado ]',
    certNote: 'Certificado disponível',
    noCert: 'Sem certificado publicado',
    enlarge: 'Ampliar certificado',
    shelfLabel:
      'Estante de livros em ASCII animada: cada estudo é um livro colorido; passe o cursor para puxá-lo e clique para abri-lo logo abaixo',
    book: {
      kind: 'tipo',
      year: 'ano',
      hours: 'carga',
      issuer: 'emissor',
      hint: '‹ puxe outro livro da estante ›',
      tabs: 'Estudos na estante',
    },
    close: 'Fechar',
  },

  dock: {
    consoleOpen: 'Console',
    consoleClose: 'Fechar console',
    actionsOpen: 'Vamos conversar',
    actionsClose: 'Fechar',
    contactMe: 'Entrar em contato',
    downloadCv: 'Baixar currículo',
  },

  terminal: {
    title: 'visitante@portfolio — zsh',
    placeholder: 'Digite help · tab completa · ↑ repete',
    prompt: 'visitante@portfolio:~$',
    close: 'Fechar console',
    boot: [
      'portfolio-cli v2.0 — sessão iniciada',
      'Digite `help` para ver os comandos disponíveis.',
      'Tab completa, ↑ e ↓ andam pelo histórico.',
    ],
    helpTitle: 'Comandos',
    helpHint: 'Nem tudo que roda aqui aparece nessa lista.',
    commands: {
      help: 'Lista os comandos',
      whoami: 'Quem sou eu',
      neofetch: 'Resumo do sistema',
      skills: 'As skills e o nível de cada uma',
      projects: 'Lista os projetos',
      open: 'Abre o card de um projeto',
      certs: 'Lista os estudos e certificados',
      cert: 'Abre um certificado',
      timeline: 'A carreira até aqui',
      // now: 'O que estou fazendo agora', // comando desativado junto com a seção "agora"
      contact: 'Canais de contato',
      copy: 'Copia um contato',
      cv: 'Baixa o currículo',
      goto: 'Rola até a seção',
      lang: 'Troca o idioma',
      snake: 'Jogo da cobrinha',
      history: 'Comandos anteriores',
      clear: 'Limpa o terminal',
      exit: 'Fecha o console',
    },
    whoami: [
      'Dev full stack focado em Node e Postgres, com front-end em React.',
      'Gosto de ASCII art, terminal e coisas que rodam sozinhas.',
    ],
    neofetchRole: 'Dev full stack jr.',
    neofetchLabels: {
      host: 'Host',
      role: 'Cargo',
      location: 'Local',
      stack: 'Stack',
      projects: 'Projetos',
      certs: 'Estudos',
      language: 'Idioma',
      uptime: 'Uptime',
    },
    skillsTierPro: 'Profissional',
    skillsTierProList: '  React · Node.js · PostgreSQL · Git · Docker · Rust',
    skillsTierSecondary: 'Secundária',
    skillsTierSecondaryList: '  Java · Python · Spring Boot · C',
    projectsTitle: 'Projetos',
    projectsWip: 'Em andamento',
    projectsHint: 'Use `open <id>` ou `open <n>` para abrir o card.',
    certsTitle: 'Estudos',
    certsHint: 'Use `cert <id>` ou `cert <n>` para abrir.',
    timelineTitle: 'Carreira',
    nowTitle: 'Agora',
    nowUpdated: 'Atualizado em {date}',
    contactTitle: 'Contato',
    opening: 'Abrindo {name}...',
    unknownProject: 'Projeto desconhecido. Rode `projects` para ver a lista.',
    unknownCertificate:
      'Certificado desconhecido. Rode `certs` para ver a lista.',
    copyUsage: 'Uso: copy <id> — disponíveis: {targets}',
    copyUnknown: 'Alvo desconhecido. Rode `contact` para ver os canais.',
    copyDone: '{target} copiado para a área de transferência.',
    copyFailed: 'Não consegui acessar a área de transferência.',
    cvDownloading: 'Baixando o currículo...',
    goingTo: 'Indo para #{section}...',
    unknownSection: 'Seção desconhecida. Use: {sections}',
    langCurrent: 'Idioma atual: {locale}',
    langUsage: 'Uso: lang <id> — disponíveis: {locales}',
    langAlready: 'O site já está nesse idioma.',
    langUnknown: 'Idioma desconhecido.',
    langSwitching: 'Trocando para {locale}...',
    historyTitle: 'Histórico',
    historyEmpty: 'Nenhum comando ainda.',
    notFound: 'Comando não encontrado: {command} — tente `help`',
    tetris: [
      'Tetris encontrado no rodapé do site.',
      'Ele joga sozinho desde o primeiro deploy, esperando alguém reparar.',
    ],
    bonfireLit: 'Bonfire lit.',
    praise: '\\[T]/ praise the sun',
    matrixHint: 'Acorde, Neo...',
    matrixStop: 'Qualquer tecla para sair',
    snake: {
      intro: 'Snake carregado. Esc devolve o console.',
      label: 'Jogo da cobrinha',
      score: 'Pontos {score}',
      best: 'Recorde {best}',
      ready: 'Setas, WASD ou deslize para começar',
      controls: 'Setas / WASD · Esc para sair',
      paused: 'Pausado — clique no tabuleiro para continuar',
      over: 'Fim de jogo — {score} pts · Enter para jogar de novo',
      exit: 'Sair ✕',
      result: 'Snake encerrado com {score} pts.',
    },
    sudoDenied:
      'Visitante não está no arquivo sudoers. Este incidente será reportado.',
    sudoGranted: [
      'Permissão concedida.',
      'Abrindo o canal de contato — a parte difícil agora é sua.',
    ],
  },

  footer: {
    note: 'Feito com carinho, atenção e personalidade :)',
    location: 'Joinville — SC',
  },

  notFound: {
    title: 'Página não encontrada',
    message: 'Essa página não existe.',
    back: '[ Voltar ao início ]',
  },

  a11y: {
    switchLanguage: 'Mudar idioma para {language}',
    grass: 'Paisagem em ASCII animada: grama se curvando com o vento, um pinheiro no morro e vaga-lumes',
    coffee: 'Xícara de café em arte ASCII animada, com a fumaça empurrada pelo cursor',
    contributions: '{total} contribuições no GitHub no último ano',
    logo: 'Logo do {name} em ASCII 3D',
    skipToContent: 'Pular para o conteúdo',
  },
}
