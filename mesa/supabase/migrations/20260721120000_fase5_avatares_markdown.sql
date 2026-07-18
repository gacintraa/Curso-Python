-- ============================================================================
-- Mesa — Fase 5: avatares de personagem (Storage) + ficha livre em Markdown
-- ----------------------------------------------------------------------------
-- Aplicar depois das migrations anteriores, no SQL Editor do Supabase. Idempotente.
--   1. Coluna personagens.ficha_md (ficha livre em Markdown).
--   2. Bucket de Storage 'avatares' (leitura pública) + policies de upload.
-- ============================================================================

-- 1. Ficha livre em Markdown (texto opcional, além da ficha estruturada).
alter table public.personagens
  add column if not exists ficha_md text;

-- 2. Storage — bucket 'avatares' (fotos de personagem)
insert into storage.buckets (id, name, public)
values ('avatares', 'avatares', true)
on conflict (id) do nothing;

drop policy if exists avatares_storage_read on storage.objects;
create policy avatares_storage_read on storage.objects
  for select using (bucket_id = 'avatares');

drop policy if exists avatares_storage_insert on storage.objects;
create policy avatares_storage_insert on storage.objects
  for insert to authenticated with check (bucket_id = 'avatares');

drop policy if exists avatares_storage_update on storage.objects;
create policy avatares_storage_update on storage.objects
  for update to authenticated using (bucket_id = 'avatares');

drop policy if exists avatares_storage_delete on storage.objects;
create policy avatares_storage_delete on storage.objects
  for delete to authenticated using (bucket_id = 'avatares');
