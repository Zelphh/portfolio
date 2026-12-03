# TODO

## Cases da HSP

O que a HSP liberou para publicar:

- Exportações Excel reescritas de Python para Rust, com streaming e benchmark (memória, tempo e CPU)
- Ferramenta de releases em Rust (Conventional Commits, versão semântica e changelog)
- Contribuições menores: atualização de PHP legado, migração de consultas MySQL → PostgreSQL e notificações por e-mail e push em Rust

O app de tasks interno e o MCP não foram liberados e ficam de fora.

Feito na branch `feat/cases`:

- [x] Seção "Cases" na home, logo depois da experiência, no formato problema → solução → resultado (`src/content/cases.ts`)
- [x] Rust com barras de antes e depois em ASCII e a ressalva do método (uma execução por configuração)
- [x] Releases com um exemplo de execução no lugar de números
- [x] Cards compactos com animação ASCII (exportação em streaming × buffer; commits subindo a versão), resumo curto e números-chave; o case completo abre num modal

Falta:

- [ ] Trocar "cenário A" e "cenário B" por algo que diga o que muda entre eles (ex.: menos CPU e mais CPU). Se não der para dizer, deixar só o cenário A.
- [ ] Colocar as contribuições menores como bullets no nó da HSP na linha do tempo. Confirmar em qual cargo (estágio ou jr.) cada uma foi feita.
- [ ] Link curto da HSP na linha do tempo para a seção de cases.
- [ ] Comando `cases` no terminal (opcional).
- [ ] Revisar a seção num celular de verdade (no print de 390px ficou ok).

## Seção "Estudos" no estilo do resto do site

- [x] Refazer a seção de certificados ("Estudos") para combinar com a estética terminal e ASCII do resto da página (estante de livros em ASCII, já na main).
