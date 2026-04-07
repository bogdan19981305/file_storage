import path from "node:path";
import { config as loadEnv } from "dotenv";
import { defineConfig } from "prisma/config";

// Prisma CLI не читает .env.local (это делает Next.js). Подгружаем для migrate / studio.
loadEnv({ path: path.resolve(process.cwd(), ".env.local") });
loadEnv({ path: path.resolve(process.cwd(), ".env") });

/**
 * URL для migrate / db push / studio.
 * Приоритет: SESSION_POOLER_URL → DIRECT_URL.
 *
 * Прямой хост db.*.supabase.co:5432 часто недоступен с IPv4-only сетей (P1001).
 * Session pooler из Supabase Connect обычно работает с IPv4.
 */
function prismaCliDatabaseUrl(): string {
  const session = process.env.SESSION_POOLER_URL?.trim();
  if (session) return session;

  const direct = process.env.DIRECT_URL?.trim();
  if (direct) return direct;

  throw new Error(
    "Set SESSION_POOLER_URL (Session pooler URI from Supabase Connect) or DIRECT_URL in .env.local. See docs/prisma-supabase-ru.md",
  );
}

export default defineConfig({
  schema: "prisma/schema.prisma",
  migrations: {
    path: "prisma/migrations",
  },
  datasource: {
    url: prismaCliDatabaseUrl(),
  },
});
