import type { ExperienceEntry } from './types'

/**
 * Work history, newest first. The single owner of these dates: the
 * terminal `timeline` is derived from this list, so a new job is added here
 * and nowhere else.
 */
export const EXPERIENCE: readonly ExperienceEntry[] = [
  {
    id: 'hsp-jr',
    company: 'HSP Software',
    role: {
      pt: 'Desenvolvedor full stack jr.',
      en: 'Junior full stack developer',
    },
    period: {
      start: { pt: 'Jul 2026', en: 'Jul 2026' },
      end: { pt: 'Atualmente', en: 'Present' },
    },
    current: true,
    highlights: {
      pt: [
        'Desenvolvimento web full stack com Node.js, React e PostgreSQL em uma plataforma de apoio geral para o setor hospitalar.',
        'Serviços independentes em Rust, integrados à aplicação principal por APIs REST, WebSocket e tarefas agendadas (cron).',
        'Criação de workflows de CI/CD para automatizar processos do time.',
        'Docker para padronizar os ambientes de desenvolvimento e deploy.',
      ],
      en: [
        'Full stack web development with Node.js, React and PostgreSQL on a general-purpose support platform for the hospital sector.',
        'Independent Rust services integrated with the main application through REST APIs, WebSocket and scheduled tasks (cron).',
        "Building CI/CD workflows to automate the team's processes.",
        'Docker to standardize the development and deploy environments.',
      ],
    },
    stack: ['Node.js', 'React', 'PostgreSQL', 'Rust', 'Docker', 'CI/CD', 'Next.js', 'WebSocket'],
  },
  {
    id: 'hsp-intern',
    company: 'HSP Software',
    role: { pt: 'Estagiário full stack', en: 'Full stack intern' },
    period: {
      start: { pt: 'Set 2025', en: 'Sep 2025' },
      end: { pt: 'Jun 2026', en: 'Jun 2026' },
    },
    current: false,
    highlights: {
      pt: ['Desenvolvimento full stack com Node.js, React e PostgreSQL.'],
      en: ['Full stack development with Node.js, React and PostgreSQL.'],
    },
    stack: ['Node.js', 'React', 'PostgreSQL', 'Python'],
  },
  {
    id: 'ambev',
    company: 'Ambev',
    role: { pt: 'Jovem aprendiz', en: 'Young apprentice' },
    period: {
      start: { pt: 'Jul 2024', en: 'Jul 2024' },
      end: { pt: 'Set 2025', en: 'Sep 2025' },
    },
    current: false,
    highlights: {
      pt: ['Atuação na área administrativa de logística.'],
      en: ['Worked in logistics administration.'],
    },
    stack: [],
  },
]
