# TODO — Fase 1: MVP Assíncrono (sem tempo real)

> Objetivo da fase: um grupo consegue, com **dados reais no Postgres**, entrar por convite, criar uma mesa, o mestre definir o template da ficha, o jogador criar/editar a ficha, postar no fórum e rolar dados com histórico salvo. **Sem tempo real** (isso é Fase 2).

Cada fatia é pequena e testável. Ao final de cada uma há **como testar** e o **critério de pronto**.

> **Status (17/07):** todo o código das fatias 1.0–1.8 está implementado e passa
> em `build`/`lint`/`typecheck`. A migration e a RLS foram validadas em um Postgres
> local com stub do Supabase (3 usuários simulados). **Falta a verificação
> ponta-a-ponta num projeto Supabase real** (só o dono pode criar/configurar) e um
> item deixado de fora do MVP: editar post do fórum (ver 1.6).

---

## 1.0 — Scaffold do projeto e ferramentas

- [x] Criar app Next.js (App Router, TS, Tailwind, ESLint) em `/mesa`.
- [x] Adicionar dependências: `@supabase/supabase-js`, `@supabase/ssr`, `@dice-roller/rpg-dice-roller`.
- [x] Criar `.env.local.example` com `NEXT_PUBLIC_SUPABASE_URL` e `NEXT_PUBLIC_SUPABASE_ANON_KEY`.
- [x] Configurar clients Supabase em `lib/supabase/` (browser + server).
- **Testar:** `npm run dev` sobe em `localhost:3000` sem erros; página inicial placeholder aparece.
- **Pronto:** projeto compila, lint passa, clients Supabase importáveis.

## 1.1 — Banco: migrations base + RLS

- [x] Migration com enums (`papel_mesa`, `tipo_post`) e tabelas: `profiles`, `mesas`, `mesa_membros`, `ficha_templates`, `personagens`, `forum_threads`, `forum_posts`, `forum_leituras`, `rolagens`.
- [x] Funções `is_member(mesa_id)` e `is_gm(mesa_id)`.
- [x] Políticas RLS: membros leem/escrevem na mesa; jogador só edita a própria ficha; GM amplo na sua mesa.
- [x] Trigger para criar `profiles` ao criar `auth.users` (ou upsert no primeiro login).
- **Testar:** aplicar migration no projeto Supabase; inserir dados de teste no SQL editor respeitando as policies.
- **Pronto:** tabelas criadas, RLS ativa, um usuário só enxerga mesas das quais é membro.

## 1.2 — Autenticação por magic link

- [x] Tela `/login` que envia magic link (Supabase Auth).
- [x] Callback de sessão e middleware que protege rotas autenticadas.
- [x] Ao logar pela primeira vez, garantir `profiles` (display_name = e-mail por padrão, editável).
- [x] Botão de logout.
- **Testar:** informar e-mail → receber link → clicar → cair logado; refresh mantém sessão; logout encerra.
- **Pronto:** só usuários logados acessam áreas internas.

## 1.3 — Mesas: criar e entrar por convite

- [x] `/mesas`: lista as mesas do usuário; botão "Criar mesa" (vira GM, gera `invite_code`).
- [x] Entrar por convite: campo para colar o código → vira `jogador` na mesa (`mesa_membros`).
- [x] Página da mesa `/mesas/[mesaId]` com navegação (Ficha, Fórum, Dados, Config).
- **Testar:** usuário A cria mesa e vê o código; usuário B entra com o código e a mesa aparece para ele.
- **Pronto:** duas contas compartilham a mesma mesa com papéis corretos.

## 1.4 — Editor de template da ficha (GM)

- [x] `/mesas/[mesaId]/config`: editor visível só para o GM.
- [x] Adicionar/remover/reordenar seções e campos (id, label, tipo, opções, padrão, obrigatório).
- [x] Salvar em `ficha_templates.schema`.
- [x] Tipos + validação do template em `lib/ficha/`.
- **Testar:** GM cria seções/campos e salva; recarregar mostra o template persistido; jogador não vê o editor.
- **Pronto:** template salvo em JSONB e legível pela renderização da ficha.

## 1.5 — Ficha do personagem (jogador)

- [x] `/mesas/[mesaId]/ficha`: renderizador que monta o formulário a partir do template.
- [x] Criar/editar a própria ficha (`nome`, `avatar_url`, `dados` JSONB); validação por tipo/obrigatório.
- [x] GM consegue visualizar as fichas dos jogadores (somente leitura na Fase 1).
- **Testar:** jogador preenche campos definidos pelo GM e salva; recarregar mantém valores; tipo errado é barrado.
- **Pronto:** ficha persistida em `dados` JSONB, renderizada a partir do template.

## 1.6 — Fórum assíncrono (threads + posts)

- [x] Listar threads da mesa (`/mesas/[mesaId]/forum`), ordenadas por atividade recente.
- [x] Criar thread; abrir thread e ver posts em ordem cronológica.
- [x] Criar post IC (escolhendo o personagem) ou OOC.
- [ ] Editar próprio post — **adiado** (RLS já permite; falta só a UI). Não é essencial ao MVP.
- [x] Marcação de "novos": comparar `created_at` dos posts com `forum_leituras.last_read_at`; atualizar leitura ao abrir a thread.
- **Testar:** A cria thread e posta; B vê badge de novidade, abre, badge some; posts IC mostram o personagem.
- **Pronto:** histórico persistente relido; novidades marcadas por usuário.

## 1.7 — Rolador de dados com histórico

- [x] Wrapper do parser em `lib/dados/` usando `@dice-roller/rpg-dice-roller` (`3d20`, `2d6+4`, `4d6dl1`, exploding/reroll).
- [x] `/mesas/[mesaId]/dados`: campo de notação + contexto opcional + personagem opcional; mostra total e detalhe.
- [x] Gravar cada rolagem em `rolagens` (`notacao`, `resultado`, `total`, `contexto`).
- [x] Histórico da mesa (lista das últimas rolagens).
- **Testar:** rolar `4d6dl1` mostra descarte do menor; recarregar mostra a rolagem no histórico.
- **Pronto:** rolagens válidas registradas e listadas (ainda sem tempo real).

## 1.8 — Fechamento da Fase 1

- [x] README de `/mesa` com setup passo a passo (criar projeto Supabase, aplicar migrations, `.env.local`, `npm run dev`).
- [x] Revisar RLS — validada em Postgres local com 3 usuários simulados (GM/jogador/estranho).
- [ ] Revalidar RLS com 2 **contas reais** no Supabase — **pende do dono** (precisa do projeto Supabase).
- [x] Atualizar `CLAUDE.md` e `spec.md` com o que mudou.
- **Testar:** seguir o README do zero numa conta Supabase limpa e chegar ao fluxo completo.
- **Pronto:** Fase 1 utilizável pelo grupo com dados reais (após a verificação com contas reais acima).

---

### Fora da Fase 1 (não fazer agora)
Tempo real (chat/rolagens/presença ao vivo) → Fase 2. Mapa/tokens/Konva → Fase 3. Notificações, iniciativa, deploy polido → Fase 4.
