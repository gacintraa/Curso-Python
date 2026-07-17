-- ============================================================================
-- Mesa — Fase 2: tempo real (Supabase Realtime) + chat ao vivo
-- ----------------------------------------------------------------------------
-- Aplicar depois da migration inicial (20260717120000_schema_inicial.sql),
-- no SQL Editor do Supabase. Idempotente.
--
-- O que faz:
--   1. Cria a tabela chat_mensagens (chat ao vivo) com RLS.
--   2. Habilita a replicação Realtime nas tabelas que serão assinadas em tempo
--      real (chat, rolagens, posts e threads do fórum). A RLS continua valendo:
--      cada cliente só recebe mudanças das mesas de que é membro.
-- ============================================================================

-- ---------------------------------------------------------------------------
-- 1. chat_mensagens
-- ---------------------------------------------------------------------------
create table if not exists public.chat_mensagens (
  id         uuid primary key default gen_random_uuid(),
  mesa_id    uuid not null references public.mesas (id) on delete cascade,
  autor_id   uuid not null references public.profiles (id) on delete cascade,
  conteudo   text not null,
  created_at timestamptz not null default now()
);

create index if not exists idx_chat_mensagens_mesa
  on public.chat_mensagens (mesa_id, created_at);

alter table public.chat_mensagens enable row level security;

-- membros leem; autor escreve a própria mensagem.
drop policy if exists chat_select on public.chat_mensagens;
create policy chat_select on public.chat_mensagens
  for select using (public.is_member(mesa_id));

drop policy if exists chat_insert on public.chat_mensagens;
create policy chat_insert on public.chat_mensagens
  for insert with check (public.is_member(mesa_id) and autor_id = auth.uid());

drop policy if exists chat_delete on public.chat_mensagens;
create policy chat_delete on public.chat_mensagens
  for delete using (autor_id = auth.uid() or public.is_gm(mesa_id));

-- ---------------------------------------------------------------------------
-- 2. Replicação Realtime
--    Adiciona as tabelas à publicação `supabase_realtime` (só se ainda não
--    estiverem lá — evita erro ao rodar de novo).
-- ---------------------------------------------------------------------------
do $$
declare
  t text;
  tabelas text[] := array[
    'chat_mensagens',
    'rolagens',
    'forum_posts',
    'forum_threads'
  ];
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
