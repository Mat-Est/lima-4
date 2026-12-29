-- À exécuter une fois dans Supabase > SQL Editor.
-- Espace de stockage privé : images JPEG, 10 Mo maximum par photo.
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('photos', 'photos', false, 10485760, array['image/jpeg']);

-- Seul le compte de la galerie peut voir et ajouter des photos
-- (même si quelqu'un d'autre arrive à créer un compte).
create policy "galerie voit les photos" on storage.objects
  for select to authenticated
  using (bucket_id = 'photos' and (select auth.jwt() ->> 'email') = 'galerie@example.com');

create policy "galerie ajoute des photos" on storage.objects
  for insert to authenticated
  with check (bucket_id = 'photos' and (select auth.jwt() ->> 'email') = 'galerie@example.com');
