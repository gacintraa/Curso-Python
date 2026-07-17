-- ============================================================================
-- Mesa — Fase 3: mapa e combate tático (mapas + tokens + Storage + Realtime)
-- ----------------------------------------------------------------------------
-- Aplicar depois das migrations 1 e 2, no SQL Editor do Supabase. Idempotente.
--
-- O que faz:
--   1. Tabelas mapas e tokens (com RLS).
--   2. Bucket de Storage 'mapas' (público p/ leitura) + policies de upload.
--   3. Habilita Realtime em mapas e tokens (posições sincronizam ao vivo).
-- ============================================================================

-- ---------------------------------------------------------------------------
-- 1. Tabelas
-- ---------------------------------------------------------------------------
create table if not exists public.mapas (
  id         uuid primary key default gen_random_uuid(),
  mesa_id    uuid not null references public.mesas (id) on delete cascade,
  nome       text not null,
  imagem_url text not null,
  grid_size  int not null default 50,
  largura    int not null default 0,
  altura     int not null default 0,
  ativo      boolean not null default false,
  created_at timestamptz not null default now()
);

create table if not exists public.tokens (
  id            uuid primary key default gen_random_uuid(),
  mapa_id       uuid not null references public.mapas (id) on delete cascade,
  personagem_id uuid references public.personagens (id) on delete set null,
  dono_id       uuid references public.profiles (id) on delete set null,
  label         text not null default '',
  cor           text not null default '#3b82f6',
  imagem_url    text,
  x             int not null default 0,
  y             int not null default 0,
  updated_at    timestamptz not null default now()
);

create index if not exists idx_mapas_mesa  on public.mapas (mesa_id);
create index if not exists idx_tokens_mapa on public.tokens (mapa_id);

-- Mantém updated_at do token (útil para ordenar/depurar sync).
drop trigger if exists trg_tokens_updated on public.tokens;
create trigger trg_tokens_updated
  before update on public.tokens
  for each row execute function public.set_updated_at();

-- ---------------------------------------------------------------------------
-- 2. RLS
-- ---------------------------------------------------------------------------
alter table public.mapas  enable row level security;
alter table public.tokens enable row level security;

-- mapas: membros leem; só o GM cria/edita/apaga.
drop policy if exists mapas_select on public.mapas;
create policy mapas_select on public.mapas
  for select using (public.is_member(mesa_id));

drop policy if exists mapas_write on public.mapas;
create policy mapas_write on public.mapas
  for all using (public.is_gm(mesa_id)) with check (public.is_gm(mesa_id));

-- tokens: membros do mapa leem; GM cria/apaga; GM move tudo e o jogador move
-- o próprio token (dono_id = auth.uid()). A mesa é derivada via o mapa.
drop policy if exists tokens_select on public.tokens;
create policy tokens_select on public.tokens
  for select using (
    public.is_member((select m.mesa_id from public.mapas m where m.id = mapa_id))
  );

drop policy if exists tokens_insert on public.tokens;
create policy tokens_insert on public.tokens
  for insert with check (
    public.is_gm((select m.mesa_id from public.mapas m where m.id = mapa_id))
  );

drop policy if exists tokens_update on public.tokens;
create policy tokens_update on public.tokens
  for update using (
    dono_id = auth.uid()
    or public.is_gm((select m.mesa_id from public.mapas m where m.id = mapa_id))
  )
  with check (
    dono_id = auth.uid()
    or public.is_gm((select m.mesa_id from public.mapas m where m.id = mapa_id))
  );

drop policy if exists tokens_delete on public.tokens;
create policy tokens_delete on public.tokens
  for delete using (
    public.is_gm((select m.mesa_id from public.mapas m where m.id = mapa_id))
  );

-- ---------------------------------------------------------------------------
-- 3. Storage — bucket 'mapas' (leitura pública; upload por membros logados)
-- ---------------------------------------------------------------------------
insert into storage.buckets (id, name, public)
values ('mapas', 'mapas', true)
on conflict (id) do nothing;

drop policy if exists mapas_storage_read on storage.objects;
create policy mapas_storage_read on storage.objects
  for select using (bucket_id = 'mapas');

drop policy if exists mapas_storage_insert on storage.objects;
create policy mapas_storage_insert on storage.objects
  for insert to authenticated with check (bucket_id = 'mapas');

drop policy if exists mapas_storage_update on storage.objects;
create policy mapas_storage_update on storage.objects
  for update to authenticated using (bucket_id = 'mapas');

drop policy if exists mapas_storage_delete on storage.objects;
create policy mapas_storage_delete on storage.objects
  for delete to authenticated using (bucket_id = 'mapas');

-- ---------------------------------------------------------------------------
-- 4. Realtime
-- ---------------------------------------------------------------------------
do $$
declare
  t text;
  tabelas text[] := array['mapas', 'tokens'];
begin
  foreach t in array tabelas loop
    if not exists (
      select 1 from pg_publication_tables
      where pubname = 'supabase_realtime'
        and schemaname = 'public'
        and tablename = t
    ) then
      execute format('alter publication supabase_realtime add table public.%I', t);
    end if;
  end loop;
end $$;
