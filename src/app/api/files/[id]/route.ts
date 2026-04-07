import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { prisma } from "@/lib/prisma";
import { serializeProfileQuota } from "../serialize";

type RouteContext = { params: Promise<{ id: string }> };

export async function DELETE(_request: Request, context: RouteContext) {
  const { id } = await context.params;

  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const file = await prisma.file.findFirst({
    where: { id, userId: user.id },
  });

  if (!file) {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }

  await prisma.file.delete({ where: { id: file.id } });

  const { error: storageError } = await supabase.storage
    .from("uploads")
    .remove([file.storagePath]);

  if (storageError) {
    console.warn("[files DELETE] storage remove:", storageError.message);
  }

  const profile = await prisma.profile.findUnique({
    where: { id: user.id },
  });

  return NextResponse.json({
    ok: true,
    profile: profile ? serializeProfileQuota(profile) : null,
  });
}
