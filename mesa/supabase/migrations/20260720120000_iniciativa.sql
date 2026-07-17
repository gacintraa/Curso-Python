-- ============================================================================
-- Mesa — Fase 4: controle de iniciativa/turnos (combate)
-- ----------------------------------------------------------------------------
-- Aplicar depois das migrations anteriores, no SQL Editor do Supabase. Idempotente.
-- Uma lista simples de combatentes por mesa, com valor de iniciativa e marcação
-- de quem é o turno atual. GM gerencia; todos veem ao vivo (Realtime).
-- ============================================================================

create table if not exists public.combate_iniciativa (
  id         uuid primary key default gen_random_uuid(),
  mesa_id    uuid not null references public.mesas (id) on delete cascade,
  nome       text not null,
  iniciativa int not null default 0,
  atual      boolean not null default false,
  created_at timestamptz not null default now()
);

create index if not exists idx_combate_mesa on public.combate_iniciativa (mesa_id);

alter table public.combate_iniciativa enable row level security;

-- membros leem; só o GM gerencia.
drop policy if exists combate_select on public.combate_iniciativa;
create policy combate_select on public.combate_iniciativa
  for select using (public.is_member(mesa_id));

drop policy if exists combate_write on public.combate_iniciativa;
create policy combate_write on public.combate_iniciativa
  for all using (public.is_gm(mesa_id)) with check (public.is_gm(mesa_id));

-- Realtime
do $$
begin
  if not exists (
    select 1 from pg_publication_tables
    where pubname = 'supabase_realtime'
      and schemaname = 'public'
      and tablename = 'combate_iniciativa'
  ) then
    execute 'alter publication supabase_realtime add table public.combate_iniciativa';
  end if;
end $$;
