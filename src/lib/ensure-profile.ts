import { prisma } from "@/lib/prisma";

/** Строка в profiles для userId (триггер Auth обычно уже создал). */
export async function ensureProfile(userId: string) {
  return prisma.profile.upsert({
    where: { id: userId },
    create: { id: userId },
    update: {},
  });
}
