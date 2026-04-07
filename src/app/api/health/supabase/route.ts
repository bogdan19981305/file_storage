import { NextResponse } from "next/server";

/**
 * GET /api/health/supabase — проверка, что переменные окружения заданы (без утечки ключей).
 */
export function GET() {
  const hasUrl = Boolean(process.env.NEXT_PUBLIC_SUPABASE_URL);
  const hasKey = Boolean(process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY);

  return NextResponse.json({
    ok: hasUrl && hasKey,
    configured: {
      url: hasUrl,
      anonKey: hasKey,
    },
  });
}
