# Projetos do portfólio

Resumo dos projetos e cases publicados no portfólio, com a stack e as datas de cada um. Fonte: `src/content/projects.ts`, `src/content/cases.ts` e `src/content/experience.ts`. As datas dos projetos pessoais vêm do GitHub: criação do repositório e último push (consultados em 14/12/2026).

## Projetos pessoais

| Projeto | Início | Último push | Stack | Status |
|---|---|---|---|---|
| WhatsRecap | 26/09/2026 | 10/12/2026 | Rust · Tauri · SQLite | Em andamento |
| Spatium | 08/02/2026 | 05/11/2026 | Tauri · Rust · React | Concluído |
| Discord Bot JS | 10/01/2026 | 11/01/2026 | Node.js · discord.js · No as a Service | Concluído |
| Conway's Game of Life | 06/05/2025 | 15/07/2025 | Python · Pygame | Concluído |
| DSCommerce | 12/02/2024 | 31/08/2026 | Java · Spring Boot · JWT | Concluído |
| Filter | 12/05/2024 | 28/05/2024 | C | Concluído |

### WhatsRecap (2026, em andamento)
**Período:** 26/09/2026 até hoje (último push em 10/12/2026)
**Stack:** Rust · Tauri · SQLite, com modelo de IA rodando localmente
**Repo:** https://github.com/Zelphh/whats-recap

App de desktop que lê o export de uma conversa do WhatsApp entre duas pessoas e gera estatísticas: quem manda mais mensagens, quem responde mais rápido, palavras e emojis favoritos, horários, figurinhas e áudios. Tudo roda localmente, nenhuma mensagem sai do computador. É o projeto escolhido para aprender IA na prática: embeddings, chunking, RAG e escrita de prompt. O dashboard e o chat (que responde citando as mensagens usadas) já funcionam; falta a detecção de momentos da relação ao longo do tempo.

### Spatium (2026)
**Período:** 08/02/2026 a 05/11/2026
**Stack:** Tauri · Rust (back-end) · React + TypeScript (front-end) · SQLite
**Repo:** https://github.com/Zelphh/Spatium

App de desktop para cronometrar e categorizar horas de foco. Cada sessão tem categoria, descrição e notas; o timer tem três modos (padrão, pomodoro e personalizado). Feito para estudar Rust e criação de apps desktop, com atalhos globais e execução em segundo plano. A IA ajudou em interfaces e algumas funções; a modelagem do banco, a estrutura e a lógica principal foram feitas à mão.

### Discord Bot JS (2026)
**Período:** 10/01/2026 a 11/01/2026
**Stack:** Node.js · discord.js v14 · axios · API No as a Service
**Repo:** https://github.com/Zelphh/discord-bot-js

Bot de Discord com o slash command `/no`, que busca na API pública No as a Service (que não é minha) um jeito criativo de dizer "não" e posta a resposta no canal. Usa `deferReply` para não dar timeout e trata o erro quando a API não responde. Feito para aprender programação assíncrona, integração com APIs externas e organização em camadas (comandos, serviços e configuração).

### Conway's Game of Life (2025)
**Período:** 06/05/2025 a 15/07/2025
**Stack:** Python · Pygame · NumPy
**Repo:** https://github.com/Zelphh/conway-s-game

Jogo da vida de Conway em que dá para editar o tabuleiro com a simulação rodando. Cada geração é calculada somando os vizinhos vivos por fatias da matriz. Projeto final do CS50x de Harvard, com extras: FPS ajustável, salvar e carregar o tabuleiro em JSON e acender ou apagar células com a simulação em execução.

### DSCommerce (2024, sem IA)
**Período:** criado em 12/02/2024; último push em 31/08/2026
**Stack:** Java · Spring Boot · Spring Data JPA · Spring Security (OAuth2/JWT) · H2 · front em HTML/CSS/JS puro
**Repo:** https://github.com/Zelphh/dscommerce

API REST de e-commerce com CRUD de produtos, categorias e pedidos, catálogo paginado, busca por nome e categoria com consultas otimizadas, e autenticação JWT com papéis (Usuário/Admin). Primeiro back-end completo, feito 100% sem IA, com exceção de um front simples para demonstração.

### Filter (2024, sem IA)
**Período:** 12/05/2024 a 28/05/2024 (datas do repositório `cs50`, que reúne outros exercícios do curso além do Filter)
**Stack:** C
**Repo:** https://github.com/Zelphh/cs50

Programa de linha de comando que aplica filtros em imagens bitmap: escala de cinza, espelhamento, desfoque e detecção de bordas (Sobel), pixel a pixel. Exercício da semana 4 do CS50x: a lógica dos filtros foi passada em texto, sem código, e a tradução para C ficou por conta do aluno.

## Cases profissionais (HSP Software)

O site não registra a data de cada case. Ambos foram feitos na HSP Software, onde trabalho desde set/2025 (estagiário full stack de set/2025 a jun/2026, júnior desde jul/2026).

### Exportações Excel reescritas em Rust
**Stack:** Rust · Python · Streaming · SQL

O serviço que gerava planilhas Excel a partir do banco era em Python e mantinha o resultado inteiro da consulta em memória. A reescrita em Rust usa streaming: cada linha vai para o arquivo assim que sai do banco. Numa exportação de mais de 1 milhão de linhas (.xlsx de ~114 MB), o pico de memória caiu de ~654 MB para ~9 MB e o tempo de CPU ficou de 4,2 a 5,9 vezes menor.

### Automação de releases
**Stack:** Rust · Conventional Commits · SemVer · CI/CD

Cada projeto, cada um com uma stack, versionava e escrevia changelog do seu jeito. A ferramenta em Rust lê os commits no padrão Conventional Commits, calcula a próxima versão semântica e gera o changelog. Agora é um fluxo de release só para todos os projetos, sem decidir versão na mão.

## Stack consolidada

- **Linguagens:** Rust, TypeScript/JavaScript, Python, Java, C, SQL
- **Desktop:** Tauri
- **Front-end:** React, HTML/CSS/JS puro
- **Back-end:** Spring Boot (JPA, Security/JWT), Node.js
- **Dados:** SQLite, H2, SQL
- **IA:** modelo local, embeddings, chunking, RAG
- **Outros:** Pygame, NumPy, discord.js, Conventional Commits, SemVer, CI/CD
