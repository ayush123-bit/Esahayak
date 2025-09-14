// lib/rateLimiter.ts
import { LRUCache } from 'lru-cache';

const WINDOW = 60 * 1000; // 1 minute
const MAX = 60; // max requests per WINDOW per key

const cache = new LRUCache<string, { count: number; resetAt: number }>({
  max: 10000,
  ttl: WINDOW * 2,
});

export function checkRateLimit(key: string) {
  const now = Date.now();
  const entry = cache.get(key);
  if (!entry || entry.resetAt < now) {
    cache.set(key, { count: 1, resetAt: now + WINDOW });
    return { limited: false, remaining: MAX - 1 };
  }
  if (entry.count >= MAX) {
    return {
      limited: true,
      remaining: 0,
      retryAfter: Math.ceil((entry.resetAt - now) / 1000),
    };
  }
  entry.count++;
  cache.set(key, entry);
  return { limited: false, remaining: MAX - entry.count };
}
