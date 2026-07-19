# CLAUDE.md — Mesa

Guia para o Claude Code trabalhar neste repositório. Mantenha atualizado conforme o projeto evolui.

## O que é

**Mesa** — web app privado de RPG de mesa híbrido (assíncrono estilo play-by-post + síncrono em tempo real) para um grupo pequeno de amigos. A especificação completa está em [`spec.md`](./spec.md); as tarefas da fase atual em [`todo.md`](./todo.md).

Prioridade: **simplicidade**. Uso privado, não comercial. Evitar over-engineering — não criar abstrações, arquivos ou "flexibilidade" que não foram pedidos.

## Stack

- **Next.js (App Router) + React + TypeScript + Tailwind CSS** — app em `/mesa`.
- **Supabase** para todo o backend: Postgres, Auth (magic link), Storage, Realtime.
- **Tempo real:** sempre **Supabase Realtime** (nunca socket próprio na Vercel).
- **Ficha customizável:** coluna **JSONB** (`personagens.dados`) + **template JSON** por mesa (`ficha_templates.schema`). Nada de EAV.
- **Dados:** parser pronto `@dice-roller/rpg-dice-roller` — não escrever parser do zero.
- **Mapa (Fase 3):** Konva.js + React-Konva.
- **Hospedagem:** Vercel (Hobby) + Supabase (free).

## Estrutura (resumo)

App em `/mesa` (isolado do resto do repo). Ver §10 de `spec.md` para a árvore completa. Pontos principais:
- `app/` — rotas (App Router); área da mesa em `app/mesas/[mesaId]/`.
- `lib/supabase/` — clients browser/server + helpers de auth.
- `lib/ficha/` — tipos e validação do template.
- `lib/dados/` — wrapper do parser de dados.
- `supabase/migrations/` — SQL versionado (tabelas, enums, RLS, triggers).

## Convenções

- **Idioma:** nomes de tabelas/colunas e domínio em **português** (`mesas`, `personagens`, `dados`, `papel`). Código/tipos em inglês quando for termo técnico neutro.
- **TypeScript** em tudo; sem `any` desnecessário. Tipos do banco em `types/`.
- **Segredos** nunca commitados. Usar `.env.local` (git-ignored) e manter `.env.local.example` só com os nomes.
- **RLS sempre ativa** em tabelas de dados. Toda nova tabela nasce com policies de pertencimento à mesa (`is_member`/`is_gm`).
- **Migrations:** cada mudança de schema é uma migration nova em `supabase/migrations/` — não editar migrations já aplicadas.
- **Tempo real:** habilitar replication só nas tabelas que forem assinadas (a partir da fase que precisar).

## Comandos (dentro de `/mesa`)

> O app já foi scaffolded (Fase 1). Setup passo a passo em [`mesa/README.md`](./mesa/README.md).

- `npm run dev` — sobe o app em `localhost:3000`.
- `npm run build` / `npm run start` — build de produção.
- `npm run lint` — ESLint.
- Migration inicial: aplicar `mesa/supabase/migrations/*.sql` no SQL Editor do Supabase.

## Modelo de dados (essencial)

Tabelas: `profiles`, `mesas` (com `dados_rapidos`), `mesa_membros` (papel `gm`/`jogador`), `ficha_templates`, `personagens`, `rolagens`, `chat_mensagens`, `mapas`/`tokens`, `combate_iniciativa`, `inventario_itens`, `inimigos`. (As tabelas `forum_*` existem no banco mas a UI do fórum foi removida na Fase 6.) Detalhe em §9 de `spec.md`.

Chaves da modelagem flexível:
- `ficha_templates.schema` (JSONB) = seções + campos definidos pelo GM.
- `personagens.dados` (JSONB) = valores preenchidos, indexados pelo `id` do campo.
- Validação da ficha é feita na **aplicação** a partir do template.

## Fases (não pular sem aprovação)

- **Fase 0** — Planejamento. Concluída.
- **Fase 1** — MVP assíncrono (auth, mesa, template, ficha, fórum, dados). Sem tempo real. **Código implementado** (fatias 1.0–1.8); falta verificação num Supabase real e o item adiado "editar post". → `todo.md`.
- **Fase 2** — Tempo real (Supabase Realtime + presença). **Código implementado** (fatias 2.0–2.4): rolagens/fórum/chat ao vivo + presença. Validação num Supabase real em `VALIDACOES.md`.
- **Fase 3** — Mapa/combate tático (Konva). **Código implementado** (fatias 3.0–3.3): upload de mapa (Storage), grid, tokens arrastáveis com sync em tempo real e permissão por dono. Validação em `VALIDACOES.md`.
- **Fase 4** — Polimento + deploy. **Código implementado** (fatias 4.1–4.4): badge de posts não-lidos, iniciativa/turnos (tempo real), tema claro/escuro e guia de deploy na Vercel. Validação em `VALIDACOES.md`.
- **Fase 5** — Melhorias de UX/visual. **Código implementado** (fatias 5.1–5.5): tema medieval (CSS/SVG), aba **Sessão** unificada, fichas prontas (D&D 5e, CoC, Tormenta20) + ficha em **Markdown**, fotos de personagem (Storage `avatares`). Deps novas: `react-markdown`, `remark-gfm`, `@tailwindcss/typography`, `konva`/`react-konva`. Validação em `VALIDACOES.md`.
- **Fase 6** — Reorganização. **Código implementado** (fatias 6.0–6.4): abas Fórum/Dados **removidas** (Chat é a comunicação; rolagem na Sessão via `dados_rapidos` configurados pelo GM no Config), Sessão com mapa em meia tela, abas novas **Inventário** (`inventario_itens`; jogador edita o próprio) e **Inimigos** (`inimigos`; RLS só GM, com "→ iniciativa"). Validação em `VALIDACOES.md`.

## Regras de trabalho

- Começar em **Plan Mode** para mudanças multi-arquivo; mostrar plano e esperar aprovação.
- Trabalhar em **fatias pequenas e testáveis**; ao terminar cada fatia, dizer **como testar** e o **critério de pronto**.
- Se a realidade divergir do plano aprovado, **PARAR e avisar** em vez de improvisar.
- Manter o código **simples e direto**; explicar decisões de arquitetura em linguagem acessível (o dono do projeto tem experiência limitada de código).
- Manter `spec.md`, `todo.md` e este `CLAUDE.md` atualizados conforme o projeto evolui.
