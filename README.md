# portfolio

Portfólio pessoal em **Next.js 15 (App Router) + React 19 + TypeScript + Tailwind CSS v4**.
Porte do protótipo HTML/JS original, reorganizado em torno de três regras: renderizar no
servidor tudo que é estático, manter a animação fora do ciclo de render do React, e deixar
cada dado com um único dono.

## Rodando

```bash
pnpm install
pnpm dev             # http://localhost:3000
pnpm build           # export estático em out/
pnpm dlx serve out   # serve o export localmente
pnpm lint            # eslint
pnpm typecheck       # tsc --noEmit
```

O site é exportado como HTML estático (`output: 'export'`), então não há servidor Node em
produção: o conteúdo de `out/` vai para qualquer host estático. Por isso `next start` não
serve o build.

## Estrutura

```
src/
├── app/                      Rotas (App Router)
│   ├── [locale]/             Layout raiz, home e /projects, uma rota estática por idioma
│   ├── fonts.ts              Fontes locais via next/font (arquivos em src/assets/fonts)
│   ├── global-not-found.tsx  404 com o próprio <html>, exportado como 404.html
│   ├── globals.css           Design tokens (@theme) e camada base
│   ├── icon.svg              Favicon
│   ├── robots.ts             /robots.txt
│   └── sitemap.ts            /sitemap.xml
│
├── components/
│   ├── ascii/                Arte ASCII animada (paisagem, café, fogueira, buraco negro,
│   │                         órbita dos projetos, estante de estudos, logos)
│   │   └── index.ts          Entradas lazy — todas com `ssr: false`
│   ├── layout/               Header, footer (com o Tetris), seletor de idioma
│   ├── projects-page/        Explorador da página /projects
│   ├── sections/             Uma pasta por seção da página
│   ├── tetris/               Tabuleiro do rodapé (canvas)
│   ├── ui/                   Primitivas reutilizáveis (heading, badge, modal)
│   └── widgets/              Dock flutuante: console, ações rápidas, snake e matrix
│
├── content/                  Dados do portfólio, bilíngues e tipados
│   ├── skills.ts  projects.ts  certificates.ts  contacts.ts
│   ├── experience.ts         Empregos — dono das datas; `timeline.ts` deriva daqui
│   ├── now.ts                Seção "agora" (desativada por enquanto)
│   ├── navigation.ts         Ids de seção (âncora, nav e comando `goto`)
│   ├── site.ts               Identidade e URLs
│   └── types.ts
│
├── hooks/                    Comportamento reutilizável, um arquivo por hook
├── i18n/                     Config, dicionários pt/en e o contrato `Dictionary`
└── lib/
    ├── ascii/                Motores de renderização ASCII (puros, sem DOM)
    ├── terminal/             Console: comandos (`commands.ts`), nomes (`names.ts`) e arte
    ├── github.ts             Calendário de contribuições, lido no build (seção "agora")
    ├── snake.ts  tetris.ts   Lógica dos jogos, sem DOM
    └── utils.ts

public/
├── index.html                `/` → idioma preferido
├── curriculo.pdf             Baixado pelo comando `cv` e pelo dock (site em português)
└── resume.pdf                O mesmo, para o site em inglês
```

### Onde mexer

| Quero mudar | Arquivo |
| --- | --- |
| Textos da interface | `src/i18n/dictionaries/{pt,en}.ts` |
| Projetos, skills, estudos, contatos | `src/content/*.ts` |
| Experiência | `src/content/experience.ts` |
| Cores, fontes, easing | `src/app/globals.css` (bloco `@theme`) |
| Comandos do console | `src/lib/terminal/commands.ts` e `names.ts` |
| Nome, e-mail, domínio | `src/content/site.ts` |
| Currículo | `public/curriculo.pdf` e, em inglês, `public/resume.pdf` (versões em texto: `curriculo.md` e `resume.md`) |

A seção "agora" e o comando `now` estão desativados por enquanto: ficam comentados em
`navigation.ts`, `page.tsx`, nos dicionários e em `src/lib/terminal/`, prontos para religar.

## Decisões de performance

**Server Components por padrão.** Hero, sobre, experiência e contato saem prontos do
servidor; só as partes com estado viram ilhas cliente: header, saudação e botões do hero,
wheel de skills, lista de projetos, estante de estudos e o dock.

**O heatmap não custa JavaScript.** O calendário de contribuições da seção "agora" é lido do
GitHub no build (`src/lib/github.ts`, a partir do fragmento HTML público do perfil — sem
token) e sai como HTML puro. Como o site é exportado estático, o gráfico é tão recente quanto
o último build; se o GitHub não responder, a seção sai sem o gráfico em vez de quebrar o
build. Com a seção desativada, a busca também fica desligada.

**Animação nunca passa pelo React.** Os frames ASCII são escritos direto em `innerHTML` via
ref, e o Tetris desenha no canvas dentro de um único efeito. Reconciliar milhares de nós 30
vezes por segundo dominaria a main thread para algo decorativo.

**Nada anima fora da tela.** `useAnimationLoop` concentra o rAF com throttle de fps, um
`IntersectionObserver` que pausa o callback quando o elemento sai da viewport, e a checagem
de `prefers-reduced-motion` — que encerra o loop em vez de rodá-lo invisível.

**Alocação zero no loop.** Os motores ASCII escrevem em buffers pré-alocados
(`Float32Array`, arrays reaproveitados), e os logos 3D giram os eixos uma vez por frame em vez
de criar um vetor por célula.

**Um idioma por rota estática.** `/pt` e `/en` são gerados no build; trocar de idioma é uma
navegação com prefetch, não um re-render de todas as strings. Sem servidor, quem resolve o
`/` é o `public/index.html`: um script mínimo escolhe o idioma (cookie → idioma do navegador
→ pt) antes da primeira pintura, com `<meta refresh>` para quem está sem JavaScript.

**Assets locais.** Fontes via `next/font` (self-hosted, sem requisição a terceiros) e os
ícones das skills baixados para `public/icons` — nenhuma dependência de CDN em runtime.

**Carregamento sob demanda.** Toda a arte ASCII e o Tetris entram por `next/dynamic` com
`ssr: false`, cada um no seu chunk.

## Acessibilidade

Link de pular para o conteúdo, arte decorativa como `role="img"` com rótulo traduzido,
wheel de skills como `listbox` com opções focáveis, estante de estudos espelhada numa lista
de abas para teclado e leitor de tela, modais em `<dialog>` nativo com `showModal()` (foco
preso e fundo inerte pelo próprio navegador), e painéis fechados fora da ordem de tabulação
(`inert`, ou `aria-hidden` + `tabIndex={-1}`).
