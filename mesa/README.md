# Mesa — app de RPG de mesa

App privado de RPG híbrido (assíncrono estilo play-by-post + síncrono em tempo real).
Este diretório (`/mesa`) contém o app Next.js. A especificação e o planejamento
estão na raiz do repositório: [`spec.md`](../spec.md), [`todo.md`](../todo.md),
[`CLAUDE.md`](../CLAUDE.md).

> **Fase atual:** Fase 1 (MVP assíncrono) — auth por convite, mesas, template de
> ficha, ficha, fórum e dados. Sem tempo real ainda (isso é a Fase 2).

## Stack

- Next.js 16 (App Router) + React 19 + TypeScript + Tailwind CSS 4
- Supabase: Postgres + Auth (magic link) + (Storage/Realtime nas fases seguintes)
- Rolador de dados: `@dice-roller/rpg-dice-roller`

---

> **Nunca mexeu no Supabase?** Comece pelo
> [`TUTORIAL-SUPABASE.md`](./TUTORIAL-SUPABASE.md) — um guia sem jargão de como
> operar o painel (chaves, migrations, login, Storage, tempo real e problemas
> comuns).

## Setup passo a passo

### 1. Criar o projeto no Supabase

1. Acesse [supabase.com](https://supabase.com), crie uma conta e um **New project** (free tier).
2. Guarde a senha do banco (não é usada pelo app, mas o Supabase pede).
3. Em **Project Settings → API**, copie:
   - **Project URL** → `NEXT_PUBLIC_SUPABASE_URL`
   - **anon public** key → `NEXT_PUBLIC_SUPABASE_ANON_KEY`

### 2. Configurar as variáveis de ambiente

```bash
cp .env.local.example .env.local
```

Edite `.env.local` e cole a URL e a anon key. (`.env.local` é git-ignored.)

### 3. Criar as tabelas (migration)

No painel do Supabase, abra **SQL Editor → New query**, cole o conteúdo de
[`supabase/migrations/20260717120000_schema_inicial.sql`](./supabase/migrations/)
e clique em **Run**. Isso cria tabelas, funções, triggers e as políticas de
segurança (RLS). O script é idempotente — pode rodar de novo sem quebrar.

### 4. Configurar o Auth (magic link)

Em **Authentication → URL Configuration**:

- **Site URL:** `http://localhost:3000`
- **Redirect URLs:** adicione `http://localhost:3000/auth/callback`

(O provedor de e-mail já vem habilitado. No free tier o Supabase envia os magic
links por e-mail real, com limite de taxa — suficiente para um grupo pequeno.)

Quando publicar na Vercel, adicione também a URL de produção
(`https://SEU-APP.vercel.app` e `.../auth/callback`).

### 5. Rodar o app

```bash
npm install
npm run dev
```

Abra <http://localhost:3000>.

---

## Como usar (fluxo da Fase 1)

1. **Entrar:** clique em *Entrar*, informe seu e-mail e clique no link recebido.
2. **Criar mesa (mestre):** em *Minhas mesas*, crie uma mesa — você vira o GM.
3. **Convidar:** na *Visão geral* da mesa, copie o **código de convite** e mande
   para os amigos. Eles entram em *Minhas mesas → Entrar por convite*.
4. **Template da ficha (mestre):** aba *Config* — defina seções e campos
   (número, texto, sim/não, lista…).
5. **Ficha (jogador):** aba *Ficha* — preencha e salve seu personagem.
6. **Fórum:** aba *Fórum* — crie threads e poste in-character (como o personagem)
   ou out-of-character. Threads com novidades ficam marcadas.
7. **Dados:** aba *Dados* — role com notação padrão (`3d20`, `2d6+4`, `4d6dl1`)
   e veja o histórico da mesa.

---

## Comandos

- `npm run dev` — desenvolvimento em `localhost:3000`
- `npm run build` / `npm run start` — build e execução de produção
- `npm run lint` — ESLint

## Estrutura

```
app/                       rotas (App Router)
  login/                   login por magic link
  auth/                    callback e signout
  mesas/                   lista, criar/entrar, e área da mesa [mesaId]/
lib/supabase/              clients browser/server + proxy de sessão
lib/ficha/                 tipos + validação do template
lib/dados/                 wrapper do rolador de dados
components/                UI reutilizável (ficha, copy-code)
types/database.ts          tipos do banco (schema public)
supabase/migrations/       SQL versionado (tabelas, RLS, triggers)
proxy.ts                   renova sessão e protege rotas (antigo middleware)
```

## Deploy na Vercel

O app fica na subpasta `mesa/` do repositório — a Vercel precisa saber disso.

1. Em [vercel.com](https://vercel.com), **Add New → Project** e importe o repositório.
2. Em **Root Directory**, selecione **`mesa`** (não a raiz do repo).
3. **Framework Preset:** Next.js (detectado automaticamente).
4. **Environment Variables:** adicione `NEXT_PUBLIC_SUPABASE_URL` e
   `NEXT_PUBLIC_SUPABASE_ANON_KEY` com os valores do seu projeto Supabase.
5. **Deploy.**
6. No **Supabase → Authentication → URL Configuration**, adicione a URL de
   produção: **Site URL** (ou Redirect URLs) `https://SEU-APP.vercel.app` e
   `https://SEU-APP.vercel.app/auth/callback`. Sem isso, o magic link de
   produção não volta para o app.

> As migrations (SQL) continuam sendo aplicadas manualmente no SQL Editor do
> Supabase — a Vercel só hospeda o front-end/servidor Next.

## Trocar o fundo por uma imagem

O site vem com um tema medieval por CSS (textura sutil). Para usar uma imagem de
fundo sua (ex.: uma arte medieval/fantasia):

1. Coloque o arquivo em `mesa/public/fundo.jpg`.
2. Em `mesa/app/globals.css`, descomente o bloco marcado **"TROCAR O FUNDO POR
   UMA IMAGEM"**.

Pronto — o app passa a usar sua imagem (com um leve escurecimento para o texto
continuar legível).

## Notas

- **Segurança:** toda tabela tem RLS ativa — só membros da mesa acessam os dados,
  jogador só edita a própria ficha, e o mestre tem permissões ampliadas na sua mesa.
- **Segredos:** nunca commite `.env.local`. Só o `.env.local.example` (com os
  nomes das variáveis) é versionado.
- **Tempo real:** rolagens, fórum, chat, tokens do mapa e iniciativa
  sincronizam via Supabase Realtime; presença mostra quem está online.
