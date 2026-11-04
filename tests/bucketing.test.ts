import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { bucket, isInRollout, murmur3X86_32 } from "@/lib/bucketing";

type Vectors = {
  murmur3: { input: string; seed: number; hash: string }[];
  buckets: { salt: string; userKey: string; bucket: number }[];
};

// Read with JSON.parse: the vectors include an unpaired surrogate on purpose, which the bundler's
// JSON loader rejects but the JSON spec (and JSON.parse) allows.
const vectors: Vectors = JSON.parse(readFileSync(new URL("./fixtures/flaglane-bucketing-vectors.json", import.meta.url), "utf8"));

// The vectors are Flaglane's own parity suite (backend/src/test/resources/fixtures), computed by the
// reference C implementation of MurmurHash3, so this port agrees with both Flaglane implementations.
describe("murmur3X86_32", () => {
  it.each(vectors.murmur3)("hashes $input with seed $seed", ({ input, seed, hash }) => {
    expect(murmur3X86_32(new TextEncoder().encode(input), seed).toString(16).padStart(8, "0")).toBe(hash);
  });
});

describe("bucket", () => {
  it.each(vectors.buckets)("puts $userKey in bucket $bucket for $salt", ({ salt, userKey, bucket: expected }) => {
    expect(bucket(salt, userKey)).toBe(expected);
  });
});

describe("isInRollout", () => {
  const keys = Array.from({ length: 500 }, (_, i) => `visitor-${i}`);

  it("reaches nobody at 0 and everybody at 10000", () => {
    expect(keys.some((k) => isInRollout("demo", k, 0))).toBe(false);
    expect(keys.every((k) => isInRollout("demo", k, 10_000))).toBe(true);
  });

  it("never takes the feature away when the rollout rises", () => {
    for (let low = 0; low < 10_000; low += 1_250) {
      const high = low + 1_250;
      for (const key of keys) {
        if (isInRollout("demo", key, low)) {
          expect(isInRollout("demo", key, high)).toBe(true);
        }
      }
    }
  });
});
