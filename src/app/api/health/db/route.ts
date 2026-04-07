import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

/**
 * GET /api/health/db — проверка, что Prisma видит Postgres (есть DATABASE_URL и миграции применены).
 */
export async function GET() {
  try {
    await prisma.$queryRaw`SELECT 1`;
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json(
      {
        ok: false,
        hint: "Set DATABASE_URL and DIRECT_URL in .env.local, then run: npx prisma migrate deploy",
      },
      { status: 503 },
    );
  }
}
