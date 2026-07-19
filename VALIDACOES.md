# Validações e aprovações — Mesa

Checklist do que **você** (dono do projeto) precisa executar num Supabase real,
já que eu não tenho acesso ao seu projeto. Também lista as decisões que assumi e
que você pode aprovar ou mudar.

Marque as caixas conforme for validando. Se algo falhar, me diga o passo e o erro.

Legenda de esforço: 🟢 rápido · 🟡 precisa de 2 contas/2 navegadores.

---

## Parte A — Setup do Supabase (uma vez)

> Guia detalhado com telas em [`mesa/README.md`](./mesa/README.md).

- [ ] **A1.** Criar projeto free em [supabase.com](https://supabase.com).
- [ ] **A2.** Copiar **Project URL** e **anon key** (Project Settings → API) para
  `mesa/.env.local` (a partir de `mesa/.env.local.example`).
- [ ] **A3.** Aplicar a **migration 1** (SQL Editor → colar
  `mesa/supabase/migrations/20260717120000_schema_inicial.sql` → Run).
  Esperado: "Success. No rows returned".
- [ ] **A4.** Aplicar a **migration 2** (mesmo processo com
  `mesa/supabase/migrations/20260718120000_realtime_e_chat.sql`).
- [ ] **A5.** Aplicar as **migrations 3 a 6** (mesmo processo, nesta ordem):
  - `20260719120000_mapas_tokens.sql` (mapa + bucket `mapas`)
  - `20260720120000_iniciativa.sql` (iniciativa de combate)
  - `20260721120000_fase5_avatares_markdown.sql` (fotos de personagem: bucket
    `avatares` + coluna de ficha em Markdown)
  - `20260722120000_inventario_inimigos_dados.sql` (inventário, inimigos e
    dados configuráveis pelo mestre)
- [ ] **A6.** Auth → URL Configuration: **Site URL** = `http://localhost:3000`;
  **Redirect URLs** += `http://localhost:3000/auth/callback`.
- [ ] **A7.** Rodar o app: dentro de `mesa/`, `npm install && npm run dev`.
  Esperado: abre em `http://localhost:3000` sem erro no console.

### Checagem rápida do banco (opcional, no SQL Editor)

- [ ] **A8.** `select tablename from pg_publication_tables where pubname='supabase_realtime';`
  → deve listar `chat_mensagens`, `rolagens`, `forum_posts`, `forum_threads`,
  `mapas`, `tokens`, `combate_iniciativa`. (Se faltar algo, uma das migrations
  não foi aplicada.)
- [ ] **A9.** Storage → devem existir os buckets **`mapas`** e **`avatares`**
  (públicos). Se faltar, a migration 3 ou 5 não rodou.

---

## Parte B — Validações da Fase 1 (assíncrono)

> Precisa de **2 contas de e-mail** (podem ser 2 e-mails seus). Chame-as de
> **Mestre** e **Jogador**.

- [ ] **B1 (🟢 auth).** Em `/login`, entre com o e-mail do Mestre → recebe o
  magic link por e-mail → clicar entra logado em `/mesas`. Atualizar a página
  mantém logado. "Sair" encerra.
  _Se o e-mail não chegar: confira o rate limit do free tier e a caixa de spam._
- [ ] **B2 (🟢 criar mesa).** Como Mestre, "Criar mesa". Você vira **Mestre** e a
  Visão geral mostra um **código de convite**.
- [ ] **B3 (🟡 convite).** Em outro navegador/anônimo, logue como Jogador e use
  "Entrar por convite" com o código. A mesa aparece para ele como **Jogador**.
- [ ] **B4 (🟢 template, só GM).** Como Mestre, aba **Config**: crie seções e
  campos (número, texto, sim/não, lista) e **Salvar template**. Recarregue: o
  template persiste. Como Jogador, a aba Config **não** aparece.
- [ ] **B5 (🟢 ficha).** Como Jogador, aba **Ficha**: preencha os campos e salve.
  Recarregue: os valores persistem. Deixe um campo obrigatório em branco → é
  barrado. Digite texto num campo numérico → é barrado.
- [ ] **B6 (🟡 ficha alheia).** O Jogador vê a própria ficha para editar; o
  Mestre vê a ficha do Jogador em "Outros personagens" (somente leitura).
- [ ] **B7 (🟢 fórum).** Crie uma thread; poste **in-character** (escolhendo o
  personagem) e **out-of-character**. Os posts aparecem na ordem certa.
- [ ] **B8 (🟡 novidades).** Com o Mestre, poste numa thread. Como Jogador, a
  lista do Fórum mostra o selo **"novidades"** nessa thread; ao abri-la, o selo
  some.
- [ ] **B9 (🟢 dados).** Aba **Dados**: role `4d6dl1` → mostra o descarte do menor
  e o total; role `2d6+4` → total coerente; role `banana` → erro de notação.
  O histórico lista as rolagens.
- [ ] **B10 (🟡 segurança RLS).** Confirme que o Jogador **não** consegue ver
  mesas de que não participa (a lista só mostra as dele) e que dois usuários na
  mesma mesa compartilham fórum/dados.

---

## Parte C — Validações da Fase 2 (tempo real)

> Abra a **mesma mesa** em **2 navegadores** logados como Mestre e Jogador, lado
> a lado. Nada aqui deve exigir recarregar a página.

- [ ] **C1 (🟡 rolagens ao vivo).** Jogador rola dados → a rolagem aparece na aba
  **Dados** do Mestre **sem recarregar**.
- [ ] **C2 (🟡 fórum ao vivo).** Com os dois na mesma thread, um posta → o post
  aparece na tela do outro **sem recarregar**.
- [ ] **C3 (🟡 chat ao vivo).** Aba **Chat**: mensagens de um aparecem
  instantaneamente para o outro; as suas ficam à direita, as do outro à esquerda.
- [ ] **C4 (🟡 presença).** Com os dois com a mesa aberta, o cabeçalho mostra
  **"Online: <nomes>"** com bolinha verde. Ao fechar uma aba, o nome some para o
  outro em alguns segundos.

_Se o tempo real não funcionar:_ confira A5/A8 (publicação Realtime) e se o
projeto Supabase está no ar. O Realtime respeita a RLS — só membros da mesa
recebem os eventos.

---

## Parte C2 — Validações da Fase 3 (mapa tático)

> Aba **Mapa**. Ainda com Mestre e Jogador em 2 navegadores.

- [ ] **CM1 (🟢 upload, só GM).** Como Mestre, em "Mapas", dê um nome, escolha
  uma imagem, ajuste o `grid` e "Subir mapa". O mapa aparece como **ativo** e o
  tabuleiro renderiza a imagem com a grade por cima.
- [ ] **CM2 (🟢 tokens, só GM).** Em "Tokens", adicione um token (rótulo, cor) e
  escolha "quem move" (o Jogador). O token aparece no tabuleiro.
- [ ] **CM3 (🟡 mover + sync).** O **Jogador** arrasta o token dele → a posição
  "encaixa" na grade e aparece no tabuleiro do **Mestre sem recarregar**.
- [ ] **CM4 (🟡 permissão).** O Jogador tenta arrastar um token que **não** é
  dele (ex.: um NPC do Mestre) → não deve conseguir mover. O Mestre move
  qualquer token.
- [ ] **CM5 (🟢 trocar/excluir mapa).** Suba um segundo mapa, use "ativar" para
  alternar, e "excluir" um mapa. O tabuleiro reflete o mapa ativo.

_Se a imagem não carregar:_ confira A9 (bucket `mapas` público).

---

## Parte C3 — Validações da Fase 4 (polimento)

- [ ] **P1 (🟡 notificação).** Com o Mestre, poste numa thread do fórum. Como
  Jogador, o menu da mesa mostra um **número** ao lado de "Fórum". Ao abrir a
  thread, o número diminui.
- [ ] **P2 (🟡 iniciativa).** Aba **Mapa** → "Iniciativa": como Mestre, adicione
  combatentes com valores; a lista ordena do maior para o menor. "Próximo turno"
  destaca o combatente da vez, e isso aparece na tela do Jogador **ao vivo**.
- [ ] **P3 (🟢 tema).** O botão 🌙/☀️ no canto superior direito alterna claro/
  escuro; recarregar mantém a escolha. Sem escolha salva, segue o tema do sistema.
- [ ] **P4 (🟢 deploy, opcional).** Publicar na Vercel com **Root Directory =
  `mesa`**, as 2 variáveis de ambiente, e a URL de produção nos redirects do
  Supabase (passo a passo no `mesa/README.md`).

---

## Parte C4 — Validações da Fase 5 (melhorias)

- [ ] **F1 (🟢 visual).** O site tem cara medieval: fundo com textura, títulos em
  fonte de display, botões em tom borgonha/ouro. (Para usar uma imagem de fundo
  sua, veja "Trocar o fundo" no `mesa/README.md`.)
- [ ] **F2 (🟢 aba Sessão).** A aba **⚔ Sessão** aparece em destaque. Nela veem-se,
  numa tela só: iniciativa/turnos, mapa, log de rolagens, jogadores e chat.
- [ ] **F3 (🟡 tudo ao vivo na Sessão).** Com Mestre e Jogador na aba Sessão: uma
  rolagem, um movimento de token, uma mensagem de chat ou o "Próximo turno"
  aparecem para o outro **sem recarregar**.
- [ ] **F4 (🟢 fichas prontas).** Como Mestre, aba **Config** → "Começar de um
  modelo pronto" → escolha D&D 5e / Call of Cthulhu / Tormenta20 → os campos
  aparecem no editor; ajuste e salve.
- [ ] **F5 (🟢 foto de personagem).** Aba **Ficha** → "trocar foto" sobe uma
  imagem; ela aparece na ficha, na lista de personagens e nos posts IC do fórum.
- [ ] **F6 (🟢 ficha em Markdown).** Aba **Ficha** → seção "Ficha em Markdown" →
  escreva ou **importe um .md** → "pré-visualizar" mostra formatado. Funciona
  mesmo sem template estruturado definido pelo mestre.

---

## Parte C5 — Validações da Fase 6 (reorganização)

> **Atenção:** as abas **Fórum** e **Dados** foram removidas nesta fase (a
> comunicação agora é o Chat e a rolagem acontece na Sessão) — os itens B7/B8/B9
> acima ficam **obsoletos** a partir daqui.

- [ ] **G1 (🟢 navegação).** Jogador vê: Visão geral, ⚔ Sessão, Ficha,
  Inventário, Chat. O mestre vê também: Mapa, Inimigos, Config.
- [ ] **G2 (🟢 dados do mestre).** Config → "Dados disponíveis": adicione/remova
  notações (inválidas são barradas) e salve.
- [ ] **G3 (🟡 rolagem na Sessão).** Na Sessão, o jogador vê os dados liberados
  como botões; clicar rola e o resultado aparece no log **dos dois lados** sem
  recarregar. O mestre também tem o campo de rolagem livre.
- [ ] **G4 (🟢 layout da Sessão).** Mapa grande à esquerda (~metade da tela);
  Chat, Rolar dados e Rolagens à direita; iniciativa no topo.
- [ ] **G5 (🟡 inventário).** Jogador adiciona/edita itens do próprio personagem
  (+/− quantidade; 0 remove); vê o dos outros só em leitura. O mestre edita
  todos.
- [ ] **G6 (🟡 inimigos, só GM).** Mestre cria inimigo, adiciona atributos
  (ex.: PV 12, CA 14), e "→ iniciativa" o coloca no combate da Sessão. Logado
  como jogador, a aba não aparece (e a rota mostra aviso).

---

## Parte D — Decisões que assumi (aprovar ou mudar)

Você pulou as perguntas de esclarecimento no início; segui com o mais simples.
Se quiser diferente, me avise que eu ajusto.

- [ ] **D1. Local do app:** subpasta `mesa/` (isolada do resto do repo).
- [ ] **D2. Login:** magic link + **código de convite** do mestre
  (alternativas: allowlist de e-mails, ou e-mail+senha).
- [ ] **D3. Supabase:** projeto na **nuvem** (sem Docker).
- [ ] **D4. Lib de dados:** `@dice-roller/rpg-dice-roller`.

### Pendências conhecidas (não bloqueiam o uso)

- [ ] **D5.** **Editar post do fórum** foi adiado (a RLS já permite; falta só a
  UI). Quer que eu implemente?
- [ ] **D6.** Presença/chat usam canais Realtime **públicos** (qualquer usuário
  logado poderia entrar num canal se soubesse o id da mesa). Para um grupo
  privado é aceitável; dá para endurecer com Realtime Authorization depois se
  quiser.
- [ ] **D7.** O bucket de Storage `mapas` é de **leitura pública** (as imagens de
  mapa são acessíveis por URL). Simplifica o carregamento no tabuleiro; para um
  grupo privado é aceitável. Dá para trocar por bucket privado + URLs assinadas
  depois, se preferir.

### Assunções da Fase 6 (me avise se quiser diferente)

- [ ] **D8.** **Fórum removido de vez** (rotas apagadas; as tabelas antigas
  ficam no banco, inofensivas). Posts antigos ficam inacessíveis pela UI.
- [ ] **D9.** **Inimigos são segredo do mestre** — jogadores não veem a aba nem
  os dados (RLS). Quando um inimigo entra na iniciativa, os jogadores veem só o
  **nome** dele lá.
- [ ] **D10.** **Jogadores só rolam os dados liberados** pelo mestre (botões);
  rolagem livre é exclusiva do GM. A aba **Chat** continua existindo para
  conversas fora da Sessão (o conteúdo é o mesmo chat da Sessão).

---

## O que já validei por conta própria (não precisa refazer)

- ✅ `build` + `lint` + `typecheck` verdes em todas as fatias das Fases 1 a 6.
- ✅ Migrations 1 a 6 aplicadas em Postgres 16 local: sem erro e **idempotentes**
  (inclui inventário/inimigos/dados_rapidos da Fase 6 — GM cria item e inimigo,
  jogador edita só o próprio inventário e **não vê** inimigos).
- ✅ **RLS testada** com 3 usuários simulados (Mestre/Jogador/estranho): criação
  de mesa, convite, isolamento entre mesas, ficha/template só do dono, chat,
  **tokens** (jogador move só o próprio; mover token alheio é barrado) e
  **iniciativa** (só GM gerencia; jogador lê).
- ✅ Funções de parse/validação da ficha e o parser de dados testados em runtime.
- ✅ Tema claro/escuro e tema medieval verificados no CSS gerado (fonte de
  display, `.card`, `.btn-primary`, textura SVG, `prose` do Markdown).

O que **não** dá para eu testar sem o seu projeto: envio real de magic link,
fluxo de sessão no navegador e os eventos de tempo real (serviço gerenciado do
Supabase). É o foco das Partes B e C acima.
