/** 1 GiB — дефолтная квота (совпадает с DEFAULT в БД). */
export const DEFAULT_STORAGE_QUOTA_BYTES = BigInt(1073741824);

export function parsePositiveBigInt(value: string | number | bigint): bigint | null {
  try {
    const n = typeof value === "bigint" ? value : BigInt(String(value));
    if (n < BigInt(0)) return null;
    return n;
  } catch {
    return null;
  }
}
