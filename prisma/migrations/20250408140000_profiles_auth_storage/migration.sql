-- Профиль пользователя = тот же UUID, что auth.users.id
CREATE TABLE "profiles" (
    "id" UUID NOT NULL,
    "storage_used_bytes" BIGINT NOT NULL DEFAULT 0,
    "storage_quota_bytes" BIGINT NOT NULL DEFAULT 1073741824,
    "created_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "profiles_pkey" PRIMARY KEY ("id")
);

ALTER TABLE "profiles" ADD CONSTRAINT "profiles_id_fkey" FOREIGN KEY ("id") REFERENCES "auth"."users"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- Уже зарегистрированные пользователи
INSERT INTO "profiles" ("id")
SELECT "id" FROM "auth"."users"
ON CONFLICT ("id") DO NOTHING;

-- Строки files без профиля (нет в auth) — удаляем, иначе FK не встанет
DELETE FROM "files" WHERE "user_id" NOT IN (SELECT "id" FROM "profiles");

ALTER TABLE "files" ADD CONSTRAINT "files_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "profiles"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- Первичная синхронизация занятого места (до триггера)
UPDATE "profiles" p
SET "storage_used_bytes" = COALESCE((
    SELECT SUM(f."size_bytes")::bigint FROM "files" f WHERE f."user_id" = p."id"
), 0);

-- Триггер: поддерживать storage_used_bytes при изменениях files
CREATE OR REPLACE FUNCTION public.tg_sync_profile_storage()
RETURNS TRIGGER
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
  IF TG_OP = 'INSERT' THEN
    UPDATE "profiles"
    SET "storage_used_bytes" = "storage_used_bytes" + NEW."size_bytes",
        "updated_at" = CURRENT_TIMESTAMP
    WHERE "id" = NEW."user_id";
    RETURN NEW;
  ELSIF TG_OP = 'DELETE' THEN
    UPDATE "profiles"
    SET "storage_used_bytes" = GREATEST(0, "storage_used_bytes" - OLD."size_bytes"),
        "updated_at" = CURRENT_TIMESTAMP
    WHERE "id" = OLD."user_id";
    RETURN OLD;
  ELSIF TG_OP = 'UPDATE' THEN
    IF OLD."user_id" IS DISTINCT FROM NEW."user_id" OR OLD."size_bytes" IS DISTINCT FROM NEW."size_bytes" THEN
      UPDATE "profiles"
      SET "storage_used_bytes" = GREATEST(0, "storage_used_bytes" - OLD."size_bytes"),
          "updated_at" = CURRENT_TIMESTAMP
      WHERE "id" = OLD."user_id";
      UPDATE "profiles"
      SET "storage_used_bytes" = "storage_used_bytes" + NEW."size_bytes",
          "updated_at" = CURRENT_TIMESTAMP
      WHERE "id" = NEW."user_id";
    END IF;
    RETURN NEW;
  END IF;
  RETURN NULL;
END;
$$;

DROP TRIGGER IF EXISTS "trg_files_profile_storage" ON "files";
CREATE TRIGGER "trg_files_profile_storage"
AFTER INSERT OR DELETE OR UPDATE ON "files"
FOR EACH ROW
EXECUTE FUNCTION public.tg_sync_profile_storage();

-- Новый пользователь Auth → строка в profiles
CREATE OR REPLACE FUNCTION public.handle_new_user_profile()
RETURNS TRIGGER
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
  INSERT INTO public.profiles (id) VALUES (NEW.id)
  ON CONFLICT (id) DO NOTHING;
  RETURN NEW;
END;
$$;

DROP TRIGGER IF EXISTS "on_auth_user_created_profile" ON auth.users;
CREATE TRIGGER "on_auth_user_created_profile"
AFTER INSERT ON auth.users
FOR EACH ROW
EXECUTE FUNCTION public.handle_new_user_profile();

-- RLS (для Supabase client из браузера; Prisma под ролью postgres обходит)
ALTER TABLE "profiles" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "files" ENABLE ROW LEVEL SECURITY;

CREATE POLICY "profiles_select_own" ON "profiles" FOR SELECT TO authenticated USING (auth.uid() = id);
CREATE POLICY "profiles_update_own" ON "profiles" FOR UPDATE TO authenticated USING (auth.uid() = id);

CREATE POLICY "files_select_own" ON "files" FOR SELECT TO authenticated USING (auth.uid() = user_id);
CREATE POLICY "files_insert_own" ON "files" FOR INSERT TO authenticated WITH CHECK (auth.uid() = user_id);
CREATE POLICY "files_update_own" ON "files" FOR UPDATE TO authenticated USING (auth.uid() = user_id);
CREATE POLICY "files_delete_own" ON "files" FOR DELETE TO authenticated USING (auth.uid() = user_id);
