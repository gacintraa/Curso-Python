# Tutorial: usando o Supabase no Mesa (para iniciantes)

Guia sem jargão para operar o backend do **Mesa**. Você não precisa saber
programar — é tudo por telas do painel do Supabase (e copiar/colar um SQL).

> Setup rápido também está no [`README.md`](./README.md). Aqui vai o "porquê" de
> cada coisa e o dia a dia.

---

## 1. O que é o Supabase (em 30 segundos)

É um "backend pronto" que dá, num só lugar:

- **Banco de dados** (Postgres) — guarda mesas, fichas, posts, rolagens…
- **Autenticação** — o login por link mágico (magic link).
- **Storage** — arquivos (as imagens dos mapas).
- **Realtime** — as atualizações ao vivo (chat, tokens do mapa…).

O app **Mesa** conversa com o Supabase usando duas informações públicas (uma URL
e uma chave). Quem controla quem-vê-o-quê é a **RLS** (explico na seção 8).

---

## 2. Criar a conta e o projeto

1. Acesse [supabase.com](https://supabase.com) → **Start your project** e entre
   (dá para usar login do GitHub).
2. **New project**. Escolha:
   - **Name:** `mesa` (ou o que quiser).
   - **Database Password:** crie uma senha forte e **guarde** (você quase não vai
     usá-la, mas o Supabase exige).
   - **Region:** escolha a mais perto de vocês (ex.: *South America (São Paulo)*).
3. Clique em **Create new project** e espere ~2 minutos enquanto ele provisiona.

---

## 3. Pegar as chaves e ligar ao app

No menu lateral: **Project Settings** (ícone de engrenagem) → **API**.

- **Project URL** → vai em `NEXT_PUBLIC_SUPABASE_URL`.
- **Project API keys → `anon` `public`** → vai em `NEXT_PUBLIC_SUPABASE_ANON_KEY`.

No projeto, dentro da pasta `mesa/`, copie o exemplo e preencha:

```bash
cp .env.local.example .env.local
```

Abra `.env.local` e cole os dois valores. Pronto — o app já sabe achar seu banco.

> ⚠️ **Nunca** use nem compartilhe a chave **`service_role`** (também na tela
> API). Ela ignora todas as regras de segurança. O app usa só a `anon`, que é
> segura para ficar no navegador porque a RLS é quem protege os dados.

---

## 4. Criar as tabelas (aplicar as migrations)

"Migration" é só um arquivo `.sql` que cria/ajusta o banco. Elas ficam em
`mesa/supabase/migrations/`. Aplique **na ordem**, uma de cada vez:

1. No menu lateral: **SQL Editor** → **New query**.
2. Abra o primeiro arquivo de migration no seu editor, **copie tudo** e **cole**
   na caixa do SQL Editor.
3. Clique em **Run** (ou `Ctrl/Cmd + Enter`). Resultado esperado:
   **"Success. No rows returned"** — quer dizer que rodou certo (não era para
   trazer linhas, e sim criar coisas).
4. Repita para cada arquivo, **nesta ordem**:
   1. `20260717120000_schema_inicial.sql` (tabelas base + segurança)
   2. `20260718120000_realtime_e_chat.sql` (chat + tempo real)
   3. `20260719120000_mapas_tokens.sql` (mapa + Storage)
   4. `20260720120000_iniciativa.sql` (iniciativa de combate)

As migrations são **idempotentes**: se rodar a mesma duas vezes, não quebra.

> Quando eu criar uma migration nova no futuro, o processo é o mesmo: abra o
> arquivo novo, cole no SQL Editor, Run.

---

## 5. Ver os dados (Table Editor)

Menu lateral: **Table Editor**. Aqui você vê as tabelas criadas
(`mesas`, `personagens`, `forum_posts`…) e os dados dentro delas — útil para
conferir que algo foi salvo, ou para apagar um registro de teste na mão.

Você **não precisa** inserir dados aqui; o app faz isso. É só uma janela para
espiar/depurar.

---

## 6. Configurar o login (Authentication)

O Mesa usa **magic link**: a pessoa digita o e-mail, recebe um link e entra
(sem senha).

Menu lateral: **Authentication** → **URL Configuration**:

- **Site URL:** `http://localhost:3000` (enquanto roda na sua máquina).
- **Redirect URLs:** adicione `http://localhost:3000/auth/callback`.
- Quando publicar na Vercel, adicione também `https://SEU-APP.vercel.app` e
  `https://SEU-APP.vercel.app/auth/callback`.

Coisas úteis por aqui:

- **Authentication → Users:** lista quem já entrou alguma vez. Não precisa
  cadastrar ninguém à mão — cada amigo se cria sozinho no primeiro login.
- O provedor de **Email** já vem ligado. No **plano free**, o envio de e-mails
  tem **limite de taxa** (poucos por hora) e pode cair no spam — suficiente para
  um grupo pequeno. Se um dia quiser volume, dá para configurar um SMTP próprio.

> **Como um amigo entra numa mesa:** ele faz login por magic link (qualquer
> e-mail) e usa o **código de convite** que o mestre mostra na tela da mesa.
> Nada a fazer no Supabase para isso.

---

## 7. Storage (imagens dos mapas)

Menu lateral: **Storage**. Depois da migration 3, deve existir um bucket
chamado **`mapas`** (público para leitura). É onde as imagens de mapa que o
mestre sobe ficam guardadas. Você pode navegar pelos arquivos aqui, mas o
upload é feito pelo app (aba **Mapa**).

Se o bucket não aparecer, é sinal de que a **migration 3** não foi aplicada.

---

## 8. Segurança: por que "não aparece nada" às vezes é o esperado

Toda tabela tem **RLS (Row Level Security)** ligada. Em português simples: o
banco só deixa cada pessoa ver/editar o que é dela.

- Você só enxerga as mesas de que participa.
- O jogador só edita a própria ficha e move o próprio token.
- O mestre tem poderes ampliados **na mesa dele**.

Por isso, se você abrir o **Table Editor** logado como o dono do projeto e não
vir dados de uma mesa, pode ser a RLS funcionando (o painel também respeita as
regras em algumas telas). Não é bug — é a proteção agindo.

Detalhe técnico (só para curiosidade): as regras usam `auth.uid()`, que é o
identificador do usuário logado. O app envia isso automaticamente.

---

## 9. Confirmar o tempo real (opcional)

O que atualiza ao vivo (chat, rolagens, fórum, tokens, iniciativa) depende de
uma "publicação" de Realtime. Para conferir, rode no **SQL Editor**:

```sql
select tablename from pg_publication_tables where pubname = 'supabase_realtime';
```

Deve listar: `chat_mensagens`, `rolagens`, `forum_posts`, `forum_threads`,
`mapas`, `tokens`, `combate_iniciativa`. Se faltar algo, alguma migration (2, 3
ou 4) não foi aplicada.

---

## 10. Tarefas do dia a dia

- **Adicionar um amigo:** nada no Supabase. Ele loga por magic link e usa o
  código de convite. (Se preferir controlar quem pode entrar, me avise — dá para
  trocar por uma lista de e-mails permitidos.)
- **Aplicar uma migration nova:** SQL Editor → cole o arquivo novo → Run.
- **Zerar dados de teste** (apaga tudo das tabelas, mantém a estrutura): rode no
  SQL Editor, com cuidado —

  ```sql
  truncate table
    public.combate_iniciativa, public.tokens, public.mapas,
    public.chat_mensagens, public.rolagens, public.forum_leituras,
    public.forum_posts, public.forum_threads, public.personagens,
    public.ficha_templates, public.mesa_membros, public.mesas
  restart identity cascade;
  ```

  (Isso **não** apaga os usuários do Auth — só os dados do jogo.)
- **Ver erros:** menu **Logs** (ex.: *Postgres*, *Auth*) mostra o que aconteceu
  no servidor, útil se algo falhar.

---

## 11. Problemas comuns

| Sintoma | Provável causa / solução |
|---|---|
| Magic link não chega | Rate limit do free tier ou spam. Espere alguns minutos e cheque o spam. |
| "permission denied" ou erro ao salvar | Alguma migration não foi aplicada, ou você não é membro daquela mesa. |
| Login não volta pro app | Falta a **Redirect URL** `/auth/callback` (seção 6). |
| Tempo real não atualiza | Publicação Realtime faltando (seção 9) ou projeto pausado. |
| Imagem do mapa não carrega | Bucket `mapas` não existe → aplicar a migration 3 (seção 7). |
| App diz que não acha o Supabase | `.env.local` sem os valores certos (seção 3); reinicie o `npm run dev`. |

---

## 12. Sobre o plano gratuito

- Projetos no free tier **pausam após ~7 dias sem uso**. É só entrar no painel e
  clicar em **Restore/Resume** que ele volta (os dados ficam guardados).
- Há limites de armazenamento e de e-mails, mas são folgados para um grupo de
  amigos.

---

## Resumo de "onde fica o quê" no painel

| Preciso… | Vá em |
|---|---|
| Pegar URL e chave | Project Settings → API |
| Criar/ajustar tabelas | SQL Editor |
| Espiar/editar dados | Table Editor |
| Configurar login | Authentication → URL Configuration |
| Ver usuários | Authentication → Users |
| Ver imagens de mapa | Storage → bucket `mapas` |
| Ver erros | Logs |

Qualquer passo que travar, me diga a tela e a mensagem que aparecer que eu te
oriento.
