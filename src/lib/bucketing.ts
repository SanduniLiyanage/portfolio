/**
 * Flaglane's percentage-rollout bucketing, ported from its TypeScript SDK (Apache-2.0,
 * github.com/SanduniLiyanage/flaglane, sdk/src/bucketing.ts and sdk/src/murmur3.ts) so the
 * rollout demo on this site buckets visitors exactly as Flaglane does:
 *
 *   murmur3_x86_32(utf8(rolloutSalt + ":" + userKey), seed = 0) unsigned % 10000
 *
 * The SDK reuses one scratch buffer for speed; this port uses TextEncoder, which writes the same
 * bytes (an unpaired surrogate becomes U+FFFD in both), because here clarity matters more.
 */

/** Buckets run 0 to 9999, so a rollout counts in basis points. */
export const BUCKET_COUNT = 10_000;

const C1 = 0xcc9e2d51;
const C2 = 0x1b873593;
const encoder = new TextEncoder();

/** MurmurHash3 x86_32 over `data`, returned as an unsigned integer. */
export function murmur3X86_32(data: Uint8Array, seed = 0): number {
  const length = data.length;
  const blocksEnd = length & ~3;
  let h1 = seed | 0;

  for (let i = 0; i < blocksEnd; i += 4) {
    const k1 = data[i] | (data[i + 1] << 8) | (data[i + 2] << 16) | (data[i + 3] << 24);
    h1 ^= mixK1(k1);
    h1 = (h1 << 13) | (h1 >>> 19);
    h1 = (Math.imul(h1, 5) + 0xe6546b64) | 0;
  }

  const tail = length & 3;
  if (tail > 0) {
    let k1 = 0;
    if (tail === 3) k1 ^= data[blocksEnd + 2] << 16;
    if (tail >= 2) k1 ^= data[blocksEnd + 1] << 8;
    k1 ^= data[blocksEnd];
    h1 ^= mixK1(k1);
  }

  h1 ^= length;
  h1 ^= h1 >>> 16;
  h1 = Math.imul(h1, 0x85ebca6b);
  h1 ^= h1 >>> 13;
  h1 = Math.imul(h1, 0xc2b2ae35);
  h1 ^= h1 >>> 16;
  return h1 >>> 0;
}

function mixK1(k1: number): number {
  let k = Math.imul(k1, C1);
  k = (k << 15) | (k >>> 17);
  return Math.imul(k, C2);
}

/** The user's bucket for this salt, 0 to 9999. */
export function bucket(rolloutSalt: string, userKey: string): number {
  return murmur3X86_32(encoder.encode(`${rolloutSalt}:${userKey}`)) % BUCKET_COUNT;
}

/** Strictly less than: 0 reaches nobody, 10000 everybody, and raising it only adds users. */
export function isInRollout(rolloutSalt: string, userKey: string, rolloutBasisPoints: number): boolean {
  return bucket(rolloutSalt, userKey) < rolloutBasisPoints;
}
