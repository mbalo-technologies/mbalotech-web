export const MIN_FILL_MS = 3000;

/**
 * Bots tend to fill the hidden "company" field and submit instantly. Without JavaScript there
 * is no start time, so only the hidden field and the rate limit apply.
 */
export function looksAutomated(
  form: { honeypot: string; startedAt: string },
  now = Date.now(),
): boolean {
  if (form.honeypot.trim() !== "") return true;
  if (form.startedAt === "") return false;
  const started = Number(form.startedAt);
  return !Number.isFinite(started) || now - started < MIN_FILL_MS;
}

/** Sliding-window limiter held in memory, so it applies per server instance. */
export function createRateLimiter(limit: number, windowMs: number) {
  const hits = new Map<string, number[]>();
  return function allow(key: string, now = Date.now()): boolean {
    for (const [k, times] of hits) {
      if (now - times[times.length - 1]! >= windowMs) hits.delete(k);
    }
    const recent = (hits.get(key) ?? []).filter((time) => now - time < windowMs);
    if (recent.length >= limit) return false;
    hits.set(key, [...recent, now]);
    return true;
  };
}
