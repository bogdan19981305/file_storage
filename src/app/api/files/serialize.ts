import type { File as PrismaFile, Profile } from "@prisma/client";

export type FileJson = {
  id: string;
  name: string;
  size: number;
  storagePath: string;
  mimeType: string | null;
  updatedAt: string;
};

export type ProfileQuotaJson = {
  storageUsedBytes: string;
  storageQuotaBytes: string;
};

export function serializeFile(f: PrismaFile): FileJson {
  const n = Number(f.sizeBytes);
  return {
    id: f.id,
    name: f.name,
    size: Number.isSafeInteger(n) ? n : Number.MAX_SAFE_INTEGER,
    storagePath: f.storagePath,
    mimeType: f.mimeType,
    updatedAt: f.updatedAt.toISOString().slice(0, 10),
  };
}

export function serializeProfileQuota(p: Profile): ProfileQuotaJson {
  return {
    storageUsedBytes: p.storageUsedBytes.toString(),
    storageQuotaBytes: p.storageQuotaBytes.toString(),
  };
}
