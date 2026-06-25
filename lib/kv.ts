import { Redis } from "@upstash/redis";

const isConfigured = Boolean(
  process.env.UPSTASH_REDIS_REST_URL && process.env.UPSTASH_REDIS_REST_TOKEN
);

let client: Redis | null = null;
if (isConfigured) {
  client = new Redis({
    url: process.env.UPSTASH_REDIS_REST_URL!,
    token: process.env.UPSTASH_REDIS_REST_TOKEN!,
  });
}

/**
 * Thin wrapper so the rest of the app never has to check "is KV configured?"
 * itself. Without Upstash env vars set, every call is a harmless no-op and
 * callers fall back to the static data in lib/profile.ts.
 */
export const kv = {
  configured: isConfigured,

  async get<T>(key: string): Promise<T | null> {
    if (!client) return null;
    try {
      return (await client.get<T>(key)) ?? null;
    } catch {
      return null;
    }
  },

  async set(key: string, value: unknown): Promise<boolean> {
    if (!client) return false;
    try {
      await client.set(key, value);
      return true;
    } catch {
      return false;
    }
  },

  async pushToList(key: string, value: unknown): Promise<boolean> {
    if (!client) return false;
    try {
      await client.lpush(key, JSON.stringify(value));
      return true;
    } catch {
      return false;
    }
  },
};
