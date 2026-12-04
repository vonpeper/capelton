// src/lib/google-ads/cache.server.ts
// Caché EN MEMORIA del proceso Node (Map) para respuestas de Google Ads.
//
// ⚠️ Solo funciona en modo `standalone` (`next start` / `node server.js`, un único proceso).
//    - En export estático (STATIC_EXPORT=true) no hay servidor: no aplica.
//    - Con varios procesos/réplicas cada uno tendría su propia caché (no compartida).
//    - Se pierde al reiniciar el contenedor (es intencional: no es persistencia).
import "server-only";

export const CACHE_TTL_MS = 10 * 60 * 1000; // 10 minutos
export const REFRESH_MIN_INTERVAL_MS = 60 * 1000; // refresh=true como máximo 1 vez por minuto por clave
const MAX_ENTRIES = 300;

interface Entry<T> {
  value: T;
  storedAt: number;
  expiresAt: number;
}

interface CacheState {
  entries: Map<string, Entry<unknown>>;
  inflight: Map<string, Promise<unknown>>;
  lastRefresh: Map<string, number>;
}

// globalThis: sobrevive al hot-reload de `next dev` sin duplicar Maps.
const g = globalThis as typeof globalThis & { __capeltonGoogleAdsCache?: CacheState };
const state: CacheState =
  g.__capeltonGoogleAdsCache ??
  (g.__capeltonGoogleAdsCache = { entries: new Map(), inflight: new Map(), lastRefresh: new Map() });

function prune(now: number) {
  for (const [k, e] of state.entries) if (e.expiresAt <= now) state.entries.delete(k);
  for (const [k, t] of state.lastRefresh) if (now - t >= REFRESH_MIN_INTERVAL_MS) state.lastRefresh.delete(k);
  // Si aún excede, elimina los más antiguos (orden de inserción del Map).
  while (state.entries.size > MAX_ENTRIES) {
    const oldest = state.entries.keys().next().value;
    if (oldest === undefined) break;
    state.entries.delete(oldest);
  }
}

export interface CachedResult<T> {
  value: T;
  /** Momento (ms) en que se obtuvo el dato de Google Ads. */
  fetchedAt: number;
  fromCache: boolean;
  /** true si se pidió refresh pero se negó por el límite de 1/min. */
  refreshThrottled: boolean;
  /** Segundos que faltan para permitir otro refresh (si refreshThrottled). */
  retryAfterSec: number;
}

/**
 * Devuelve el valor en caché o ejecuta `loader` (deduplicando peticiones simultáneas).
 * `forceRefresh` ignora la caché, salvo que la misma clave se haya refrescado hace < 1 min.
 */
export async function cached<T>(
  key: string,
  loader: () => Promise<T>,
  opts: { forceRefresh?: boolean; ttlMs?: number } = {}
): Promise<CachedResult<T>> {
  const now = Date.now();
  const ttl = opts.ttlMs ?? CACHE_TTL_MS;
  const existing = state.entries.get(key) as Entry<T> | undefined;
  let refreshThrottled = false;
  let retryAfterSec = 0;

  let wantsFresh = Boolean(opts.forceRefresh);
  if (wantsFresh) {
    const last = state.lastRefresh.get(key) ?? 0;
    if (now - last < REFRESH_MIN_INTERVAL_MS && existing && existing.expiresAt > now) {
      wantsFresh = false;
      refreshThrottled = true;
      retryAfterSec = Math.ceil((REFRESH_MIN_INTERVAL_MS - (now - last)) / 1000);
    }
  }

  if (!wantsFresh && existing && existing.expiresAt > now) {
    return { value: existing.value, fetchedAt: existing.storedAt, fromCache: true, refreshThrottled, retryAfterSec };
  }

  const pending = state.inflight.get(key) as Promise<T> | undefined;
  if (pending) {
    const value = await pending;
    const e = state.entries.get(key) as Entry<T> | undefined;
    return { value, fetchedAt: e?.storedAt ?? Date.now(), fromCache: false, refreshThrottled, retryAfterSec };
  }

  const p = (async () => {
    const value = await loader();
    const storedAt = Date.now();
    state.entries.set(key, { value, storedAt, expiresAt: storedAt + ttl });
    if (opts.forceRefresh) state.lastRefresh.set(key, storedAt);
    prune(storedAt);
    return value;
  })();
  state.inflight.set(key, p);
  try {
    const value = await p;
    const e = state.entries.get(key) as Entry<T> | undefined;
    return { value, fetchedAt: e?.storedAt ?? Date.now(), fromCache: false, refreshThrottled, retryAfterSec };
  } finally {
    state.inflight.delete(key);
  }
}
