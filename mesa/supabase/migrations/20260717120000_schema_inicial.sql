-- ============================================================================
-- Mesa — Schema inicial (Fase 1: MVP assíncrono)
-- ----------------------------------------------------------------------------
-- Como aplicar (Supabase na nuvem, sem Docker):
--   Painel do Supabase -> SQL Editor -> cole este arquivo inteiro -> Run.
-- (Se um dia usar a Supabase CLI: `supabase db push` aplica esta migration.)
--
-- Este arquivo cria: enums, tabelas da Fase 1, funções auxiliares de acesso,
-- triggers e políticas RLS. É idempotente no que dá para ser (drop policy if
-- exists antes de criar), para poder rodar de novo sem quebrar.
-- ============================================================================

-- ---------------------------------------------------------------------------
-- 1. Enums
-- ---------------------------------------------------------------------------
do $$ begin
  create type public.papel_mesa as enum ('gm', 'jogador');
exception when duplicate_object then null; end $$;

do $$ begin
  create type public.tipo_post as enum ('ic', 'ooc');
exception when duplicate_object then null; end $$;

-- ---------------------------------------------------------------------------
-- 2. Tabelas
-- ---------------------------------------------------------------------------

-- Perfil do usuário (espelha auth.users, criado por trigger no 1º login).
create table if not exists public.profiles (
  id           uuid primary key references auth.users (id) on delete cascade,
  display_name text not null,
  avatar_url   text,
  created_at   timestamptz not null default now()
);

-- A mesa/campanha.
create table if not exists public.mesas (
  id          uuid primary key default gen_random_uuid(),
  nome        text not null,
  descricao   text,
  gm_id       uuid not null references public.profiles (id) on delete cascade,
  invite_code text not null unique default encode(gen_random_bytes(6), 'hex'),
  created_at  timestamptz not null default now()
);

-- Quem participa da mesa e com qual papel.
create table if not exists public.mesa_membros (
  id        uuid primary key default gen_random_uuid(),
  mesa_id   uuid not null references public.mesas (id) on delete cascade,
  user_id   uuid not null references public.profiles (id) on delete cascade,
  papel     public.papel_mesa not null default 'jogador',
  joined_at timestamptz not null default now(),
  unique (mesa_id, user_id)
);

-- Template da ficha definido pelo GM (schema dinâmico em JSONB). 1 por mesa.
create table if not exists public.ficha_templates (
  id         uuid primary key default gen_random_uuid(),
  mesa_id    uuid not null unique references public.mesas (id) on delete cascade,
  schema     jsonb not null default '{"secoes": []}'::jsonb,
  updated_at timestamptz not null default now()
);

-- Ficha do personagem (campos comuns + JSONB `dados` para os campos do template).
create table if not exists public.personagens (
  id         uuid primary key default gen_random_uuid(),
  mesa_id    uuid not null references public.mesas (id) on delete cascade,
  dono_id    uuid not null references public.profiles (id) on delete cascade,
  nome       text not null,
  avatar_url text,
  dados      jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- Fórum: threads (cenas/tópicos).
create table if not exists public.forum_threads (
  id         uuid primary key default gen_random_uuid(),
  mesa_id    uuid not null references public.mesas (id) on delete cascade,
  titulo     text not null,
  criado_por uuid not null references public.profiles (id) on delete cascade,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- Fórum: posts dentro de uma thread.
create table if not exists public.forum_posts (
  id            uuid primary key default gen_random_uuid(),
  thread_id     uuid not null references public.forum_threads (id) on delete cascade,
  autor_id      uuid not null references public.profiles (id) on delete cascade,
  personagem_id uuid references public.personagens (id) on delete set null,
  tipo          public.tipo_post not null default 'ic',
  conteudo      text not null,
  created_at    timestamptz not null default now(),
  edited_at     timestamptz
);

-- Controle de "posts novos" por usuário (última leitura de cada thread).
create table if not exists public.forum_leituras (
  user_id      uuid not null references public.profiles (id) on delete cascade,
  thread_id    uuid not null references public.forum_threads (id) on delete cascade,
  last_read_at timestamptz not null default now(),
  primary key (user_id, thread_id)
);

-- Histórico de rolagens de dados.
create table if not exists public.rolagens (
  id            uuid primary key default gen_random_uuid(),
  mesa_id       uuid not null references public.mesas (id) on delete cascade,
  autor_id      uuid not null references public.profiles (id) on delete cascade,
  personagem_id uuid references public.personagens (id) on delete set null,
  notacao       text not null,
  resultado     jsonb not null,
  total         numeric not null,
  contexto      text,
  created_at    timestamptz not null default now()
);

-- Índices para as FKs mais consultadas.
create index if not exists idx_mesa_membros_mesa    on public.mesa_membros (mesa_id);
create index if not exists idx_mesa_membros_user    on public.mesa_membros (user_id);
create index if not exists idx_personagens_mesa     on public.personagens (mesa_id);
create index if not exists idx_personagens_dono     on public.personagens (dono_id);
create index if not exists idx_forum_threads_mesa   on public.forum_threads (mesa_id);
create index if not exists idx_forum_posts_thread   on public.forum_posts (thread_id);
create index if not exists idx_rolagens_mesa        on public.rolagens (mesa_id);

-- ---------------------------------------------------------------------------
-- 3. Funções auxiliares de acesso
--    SECURITY DEFINER para NÃO cair em recursão de RLS: elas leem as tabelas
--    ignorando as policies (senão uma policy de mesa_membros que chama
--    is_member(), que lê mesa_membros, entraria em loop infinito).
-- ---------------------------------------------------------------------------
create or replace function public.is_member(p_mesa_id uuid)
returns boolean
language sql
security definer
set search_path = public
stable
as $$
  select exists (
    select 1 from public.mesa_membros m
    where m.mesa_id = p_mesa_id and m.user_id = auth.uid()
  );
$$;

create or replace function public.is_gm(p_mesa_id uuid)
returns boolean
language sql
security definer
set search_path = public
stable
as $$
  select exists (
    select 1 from public.mesas mz
    where mz.id = p_mesa_id and mz.gm_id = auth.uid()
  );
$$;

-- Entrar numa mesa pelo código de convite. SECURITY DEFINER para poder achar
-- a mesa antes de o usuário ser membro (a policy de SELECT exige pertencimento).
create or replace function public.join_mesa(p_invite_code text)
returns uuid
language plpgsql
security definer
set search_path = public
as $$
declare
  v_mesa_id uuid;
begin
  select id into v_mesa_id from public.mesas where invite_code = p_invite_code;
  if v_mesa_id is null then
    raise exception 'Código de convite inválido' using errcode = 'no_data_found';
  end if;
  insert into public.mesa_membros (mesa_id, user_id, papel)
  values (v_mesa_id, auth.uid(), 'jogador')
  on conflict (mesa_id, user_id) do nothing;
  return v_mesa_id;
end;
$$;

-- ---------------------------------------------------------------------------
-- 4. Triggers
-- ---------------------------------------------------------------------------

-- Cria o profile automaticamente quando um usuário se cadastra no Auth.
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  insert into public.profiles (id, display_name)
  values (
    new.id,
    coalesce(new.raw_user_meta_data ->> 'display_name', split_part(new.email, '@', 1))
  )
  on conflict (id) do nothing;
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

-- Ao criar uma mesa, adiciona o GM como membro (papel 'gm').
create or replace function public.handle_new_mesa()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  insert into public.mesa_membros (mesa_id, user_id, papel)
  values (new.id, new.gm_id, 'gm')
  on conflict (mesa_id, user_id) do nothing;
  return new;
end;
$$;

drop trigger if exists on_mesa_created on public.mesas;
create trigger on_mesa_created
  after insert on public.mesas
  for each row execute function public.handle_new_mesa();

-- Mantém `updated_at` em dia (personagens, ficha_templates).
create or replace function public.set_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists trg_personagens_updated on public.personagens;
create trigger trg_personagens_updated
  before update on public.personagens
  for each row execute function public.set_updated_at();

drop trigger if exists trg_ficha_templates_updated on public.ficha_templates;
create trigger trg_ficha_templates_updated
  before update on public.ficha_templates
  for each row execute function public.set_updated_at();

-- Ao inserir um post, "sobe" a thread (updated_at = agora) para ordenar por
-- atividade recente.
create or replace function public.bump_thread()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  update public.forum_threads set updated_at = now() where id = new.thread_id;
  return new;
end;
$$;

drop trigger if exists trg_forum_posts_bump on public.forum_posts;
create trigger trg_forum_posts_bump
  after insert on public.forum_posts
  for each row execute function public.bump_thread();

-- ---------------------------------------------------------------------------
-- 5. RLS — ativa em todas as tabelas de dados
-- ---------------------------------------------------------------------------
alter table public.profiles        enable row level security;
alter table public.mesas           enable row level security;
alter table public.mesa_membros    enable row level security;
alter table public.ficha_templates enable row level security;
alter table public.personagens     enable row level security;
alter table public.forum_threads   enable row level security;
alter table public.forum_posts     enable row level security;
alter table public.forum_leituras  enable row level security;
alter table public.rolagens        enable row level security;

-- profiles: qualquer usuário logado lê perfis (nomes/avatares do grupo);
-- cada um só edita o próprio.
drop policy if exists profiles_select on public.profiles;
create policy profiles_select on public.profiles
  for select using (auth.uid() is not null);

drop policy if exists profiles_update on public.profiles;
create policy profiles_update on public.profiles
  for update using (id = auth.uid()) with check (id = auth.uid());

drop policy if exists profiles_insert on public.profiles;
create policy profiles_insert on public.profiles
  for insert with check (id = auth.uid());

-- mesas: membros leem; só o dono (gm) cria/edita/apaga.
-- (Entrar por convite é via função join_mesa, que ignora esta policy.)
-- O `or gm_id = auth.uid()` é necessário para o INSERT ... RETURNING do cliente
-- Supabase: ao criar a mesa, a linha de membro do GM só é criada pelo trigger
-- AFTER INSERT, então neste instante `is_member(id)` ainda é falso — mas o GM
-- é o dono e precisa poder ler a linha recém-criada.
drop policy if exists mesas_select on public.mesas;
create policy mesas_select on public.mesas
  for select using (public.is_member(id) or gm_id = auth.uid());

drop policy if exists mesas_insert on public.mesas;
create policy mesas_insert on public.mesas
  for insert with check (gm_id = auth.uid());

drop policy if exists mesas_update on public.mesas;
create policy mesas_update on public.mesas
  for update using (gm_id = auth.uid()) with check (gm_id = auth.uid());

drop policy if exists mesas_delete on public.mesas;
create policy mesas_delete on public.mesas
  for delete using (gm_id = auth.uid());

-- mesa_membros: membros veem os colegas; GM gerencia; cada um pode sair.
drop policy if exists membros_select on public.mesa_membros;
create policy membros_select on public.mesa_membros
  for select using (public.is_member(mesa_id));

drop policy if exists membros_insert on public.mesa_membros;
create policy membros_insert on public.mesa_membros
  for insert with check (public.is_gm(mesa_id));

drop policy if exists membros_update on public.mesa_membros;
create policy membros_update on public.mesa_membros
  for update using (public.is_gm(mesa_id));

drop policy if exists membros_delete on public.mesa_membros;
create policy membros_delete on public.mesa_membros
  for delete using (public.is_gm(mesa_id) or user_id = auth.uid());

-- ficha_templates: membros leem; só o GM edita.
drop policy if exists templates_select on public.ficha_templates;
create policy templates_select on public.ficha_templates
  for select using (public.is_member(mesa_id));

drop policy if exists templates_write on public.ficha_templates;
create policy templates_write on public.ficha_templates
  for all using (public.is_gm(mesa_id)) with check (public.is_gm(mesa_id));

-- personagens: membros veem as fichas da mesa; jogador só cria/edita/apaga a
-- própria (GM também pode apagar).
drop policy if exists personagens_select on public.personagens;
create policy personagens_select on public.personagens
  for select using (public.is_member(mesa_id));

drop policy if exists personagens_insert on public.personagens;
create policy personagens_insert on public.personagens
  for insert with check (public.is_member(mesa_id) and dono_id = auth.uid());

drop policy if exists personagens_update on public.personagens;
create policy personagens_update on public.personagens
  for update using (dono_id = auth.uid()) with check (dono_id = auth.uid());

drop policy if exists personagens_delete on public.personagens;
create policy personagens_delete on public.personagens
  for delete using (dono_id = auth.uid() or public.is_gm(mesa_id));

-- forum_threads: membros leem/criam; autor ou GM edita/apaga.
drop policy if exists threads_select on public.forum_threads;
create policy threads_select on public.forum_threads
  for select using (public.is_member(mesa_id));

drop policy if exists threads_insert on public.forum_threads;
create policy threads_insert on public.forum_threads
  for insert with check (public.is_member(mesa_id) and criado_por = auth.uid());

drop policy if exists threads_update on public.forum_threads;
create policy threads_update on public.forum_threads
  for update using (criado_por = auth.uid() or public.is_gm(mesa_id));

drop policy if exists threads_delete on public.forum_threads;
create policy threads_delete on public.forum_threads
  for delete using (criado_por = auth.uid() or public.is_gm(mesa_id));

-- forum_posts: membros da mesa da thread leem; autor posta; autor/GM edita/apaga.
drop policy if exists posts_select on public.forum_posts;
create policy posts_select on public.forum_posts
  for select using (
    public.is_member((select t.mesa_id from public.forum_threads t where t.id = thread_id))
  );

drop policy if exists posts_insert on public.forum_posts;
create policy posts_insert on public.forum_posts
  for insert with check (
    autor_id = auth.uid()
    and public.is_member((select t.mesa_id from public.forum_threads t where t.id = thread_id))
  );

drop policy if exists posts_update on public.forum_posts;
create policy posts_update on public.forum_posts
  for update using (
    autor_id = auth.uid()
    or public.is_gm((select t.mesa_id from public.forum_threads t where t.id = thread_id))
  );

drop policy if exists posts_delete on public.forum_posts;
create policy posts_delete on public.forum_posts
  for delete using (
    autor_id = auth.uid()
    or public.is_gm((select t.mesa_id from public.forum_threads t where t.id = thread_id))
  );

-- forum_leituras: cada um só enxerga/gerencia as próprias leituras.
drop policy if exists leituras_all on public.forum_leituras;
create policy leituras_all on public.forum_leituras
  for all using (user_id = auth.uid()) with check (user_id = auth.uid());

-- rolagens: membros leem; autor registra; autor/GM apaga (rolagem não se edita).
drop policy if exists rolagens_select on public.rolagens;
create policy rolagens_select on public.rolagens
  for select using (public.is_member(mesa_id));

drop policy if exists rolagens_insert on public.rolagens;
create policy rolagens_insert on public.rolagens
  for insert with check (public.is_member(mesa_id) and autor_id = auth.uid());

drop policy if exists rolagens_delete on public.rolagens;
create policy rolagens_delete on public.rolagens
  for delete using (autor_id = auth.uid() or public.is_gm(mesa_id));
