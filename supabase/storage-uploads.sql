-- Выполни в Supabase → SQL Editor (один раз), если ещё нет бакета uploads.
-- Политики: каждый пользователь работает только со своей папкой {user_id}/...

INSERT INTO storage.buckets (id, name, public)
VALUES ('uploads', 'uploads', false)
ON CONFLICT (id) DO NOTHING;

DROP POLICY IF EXISTS "uploads_insert_own_folder" ON storage.objects;
DROP POLICY IF EXISTS "uploads_select_own_folder" ON storage.objects;
DROP POLICY IF EXISTS "uploads_update_own_folder" ON storage.objects;
DROP POLICY IF EXISTS "uploads_delete_own_folder" ON storage.objects;

CREATE POLICY "uploads_insert_own_folder"
ON storage.objects FOR INSERT TO authenticated
WITH CHECK (
  bucket_id = 'uploads'
  AND split_part(name, '/', 1) = auth.uid()::text
);

CREATE POLICY "uploads_select_own_folder"
ON storage.objects FOR SELECT TO authenticated
USING (
  bucket_id = 'uploads'
  AND split_part(name, '/', 1) = auth.uid()::text
);

CREATE POLICY "uploads_update_own_folder"
ON storage.objects FOR UPDATE TO authenticated
USING (
  bucket_id = 'uploads'
  AND split_part(name, '/', 1) = auth.uid()::text
);

CREATE POLICY "uploads_delete_own_folder"
ON storage.objects FOR DELETE TO authenticated
USING (
  bucket_id = 'uploads'
  AND split_part(name, '/', 1) = auth.uid()::text
);
