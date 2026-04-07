import { NextResponse } from "next/server";
import { z } from "zod";
import { createClient } from "@/lib/supabase/server";
import { ensureProfile } from "@/lib/ensure-profile";
import { prisma } from "@/lib/prisma";
import { parsePositiveBigInt } from "@/lib/storage-quota";
import { serializeFile, serializeProfileQuota } from "./serialize";

const createBodySchema = z.object({
  name: z.string().min(1).max(512),
  sizeBytes: z.string().regex(/^\d+$/),
  storagePath: z.string().min(1).max(1024),
  mimeType: z.string().max(255).nullable().optional(),
});

export async function GET() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const profile = await ensureProfile(user.id);

  const files = await prisma.file.findMany({
    where: { userId: user.id },
    orderBy: { createdAt: "desc" },
  });

  return NextResponse.json({
    files: files.map(serializeFile),
    profile: serializeProfileQuota(profile),
  });
}

export async function POST(request: Request) {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  let json: unknown;
  try {
    json = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }

  const parsed = createBodySchema.safeParse(json);
  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid body" }, { status: 400 });
  }

  const { name, sizeBytes: sizeStr, storagePath, mimeType } = parsed.data;
  const sizeBytes = parsePositiveBigInt(sizeStr);
  if (sizeBytes === null) {
    return NextResponse.json({ error: "Invalid sizeBytes" }, { status: 400 });
  }

  const prefix = `${user.id}/`;
  if (!storagePath.startsWith(prefix)) {
    return NextResponse.json(
      { error: "storagePath must start with your user folder" },
      { status: 400 },
    );
  }

  const profile = await ensureProfile(user.id);

  if (profile.storageUsedBytes + sizeBytes > profile.storageQuotaBytes) {
    return NextResponse.json(
      {
        error: "Storage quota exceeded",
        used: profile.storageUsedBytes.toString(),
        quota: profile.storageQuotaBytes.toString(),
      },
      { status: 413 },
    );
  }

  try {
    const file = await prisma.file.create({
      data: {
        userId: user.id,
        name,
        sizeBytes,
        storagePath,
        mimeType: mimeType ?? null,
      },
    });

    const profileAfter = await prisma.profile.findUniqueOrThrow({
      where: { id: user.id },
    });

    return NextResponse.json({
      file: serializeFile(file),
      profile: serializeProfileQuota(profileAfter),
    });
  } catch (e) {
    const msg = e instanceof Error ? e.message : "Create failed";
    if (msg.includes("Unique constraint")) {
      return NextResponse.json({ error: "File path already exists" }, { status: 409 });
    }
    return NextResponse.json({ error: msg }, { status: 500 });
  }
}
