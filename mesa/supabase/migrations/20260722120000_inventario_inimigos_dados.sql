-- ============================================================================
-- Mesa — Fase 6: inventário, inimigos e dados configuráveis pelo mestre
-- ----------------------------------------------------------------------------
-- Aplicar depois das migrations anteriores, no SQL Editor do Supabase. Idempotente.
--   1. mesas.dados_rapidos — notações de dados que o GM disponibiliza aos
--      jogadores (botões de rolagem rápida na aba Sessão).
--   2. inventario_itens — itens por personagem (GM gerencia tudo; jogador
--      gerencia os itens do próprio personagem).
--   3. inimigos — fichas de inimigos, visíveis e editáveis SÓ pelo mestre.
-- ============================================================================

-- 1. Dados rápidos configuráveis (default com os dados clássicos).
alter table public.mesas
  add column if not exists dados_rapidos text[] not null
  default '{1d20,1d12,1d10,1d8,1d6,1d4,2d6}';

-- 2. Inventário -------------------------------------------------------------
create table if not exists public.inventario_itens (
  id            uuid primary key default gen_random_uuid(),
  mesa_id       uuid not null references public.mesas (id) on delete cascade,
  personagem_id uuid not null references public.personagens (id) on delete cascade,
  nome          text not null,
  quantidade    int not null default 1,
  descricao     text,
  created_at    timestamptz not null default now(),
  updated_at    timestamptz not null default now()
);

create index if not exists idx_inventario_mesa on public.inventario_itens (mesa_id);
create index if not exists idx_inventario_pers on public.inventario_itens (personagem_id);

drop trigger if exists trg_inventario_updated on public.inventario_itens;
create trigger trg_inventario_updated
  before update on public.inventario_itens
  for each row execute function public.set_updated_at();

alter table public.inventario_itens enable row level security;

-- membros veem o inventário da mesa; escreve o GM ou o dono do personagem.
drop policy if exists inventario_select on public.inventario_itens;
create policy inventario_select on public.inventario_itens
  for select using (public.is_member(mesa_id));

drop policy if exists inventario_write on public.inventario_itens;
create policy inventario_write on public.inventario_itens
  for all using (
    public.is_gm(mesa_id)
    or exists (
      select 1 from public.personagens p
      where p.id = personagem_id and p.dono_id = auth.uid()
    )
  )
  with check (
    public.is_gm(mesa_id)
    or exists (
      select 1 from public.personagens p
      where p.id = personagem_id and p.dono_id = auth.uid()
    )
  );

-- 3. Inimigos ---------------------------------------------------------------
create table if not exists public.inimigos (
  id         uuid primary key default gen_random_uuid(),
  mesa_id    uuid not null references public.mesas (id) on delete cascade,
  nome       text not null,
  descricao  text,
  -- Atributos livres (chave -> valor), ex.: {"PV": 12, "CA": 14, "Ataque": "+4"}
  atributos  jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists idx_inimigos_mesa on public.inimigos (mesa_id);

drop trigger if exists trg_inimigos_updated on public.inimigos;
create trigger trg_inimigos_updated
  before update on public.inimigos
  for each row execute function public.set_updated_at();

alter table public.inimigos enable row level security;

-- Fichas de inimigos são segredo do mestre: só o GM lê e escreve.
drop policy if exists inimigos_all on public.inimigos;
create policy inimigos_all on public.inimigos
  for all using (public.is_gm(mesa_id)) with check (public.is_gm(mesa_id));
