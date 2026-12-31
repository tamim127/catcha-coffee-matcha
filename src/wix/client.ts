import { WIX_CLIENT_ID } from './config';

const API = 'https://www.wixapis.com';
const CACHE_KEY = 'catcha.wix.visitorToken';

type CachedToken = { token: string; expiresAt: number };

let inFlight: Promise<string> | null = null;
let memory: CachedToken | null = null;

function readCache(): CachedToken | null {
  if (memory && memory.expiresAt > Date.now()) return memory;
  try {
    const raw = sessionStorage.getItem(CACHE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as CachedToken;
    return parsed.expiresAt > Date.now() ? parsed : null;
  } catch {
    return null;
  }
}

function writeCache(value: CachedToken) {
  memory = value;
  try {
    sessionStorage.setItem(CACHE_KEY, JSON.stringify(value));
  } catch {
    /* private mode: the in-memory copy still serves this page view */
  }
}

/**
 * A visitor (anonymous) access token for this site's OAuth app. It can read the public
 * collections and create a form submission — nothing else.
 */
export async function visitorToken(): Promise<string> {
  const cached = readCache();
  if (cached) return cached.token;
  if (inFlight) return inFlight;

  inFlight = (async () => {
    const res = await fetch(`${API}/oauth2/token`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ clientId: WIX_CLIENT_ID, grantType: 'anonymous' }),
    });
    if (!res.ok) throw new Error(`Wix token request failed (${res.status}).`);
    const data = (await res.json()) as { access_token?: string; expires_in?: number };
    if (!data.access_token) throw new Error('Wix did not return an access token.');
    // Refresh a minute early so a request never goes out on an expiring token.
    const ttl = (data.expires_in ?? 14400) * 1000 - 60_000;
    writeCache({ token: data.access_token, expiresAt: Date.now() + Math.max(ttl, 30_000) });
    return data.access_token;
  })();

  try {
    return await inFlight;
  } finally {
    inFlight = null;
  }
}

/** Call a Wix REST endpoint as a visitor. Retries once on 401 with a fresh token. */
export async function wixFetch<T>(path: string, init: RequestInit = {}, retry = true): Promise<T> {
  const token = await visitorToken();
  const res = await fetch(`${API}${path}`, {
    ...init,
    headers: { Authorization: token, 'Content-Type': 'application/json', ...(init.headers ?? {}) },
  });

  if (res.status === 401 && retry) {
    memory = null;
    try {
      sessionStorage.removeItem(CACHE_KEY);
    } catch {
      /* nothing to clear */
    }
    return wixFetch<T>(path, init, false);
  }

  if (!res.ok) {
    const body = await res.text().catch(() => '');
    throw new Error(`Wix ${path} failed (${res.status}). ${body.slice(0, 200)}`);
  }
  return (await res.json()) as T;
}
