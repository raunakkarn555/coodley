import { auth } from './firebase';

const FUNCTIONS_BASE = '/.netlify/functions';

async function getToken(forceRefresh = false) {
  if (!auth.currentUser) return null;
  return auth.currentUser.getIdToken(forceRefresh);
}

/**
 * Calls a Netlify Function with a fresh Firebase ID token attached.
 * If the first attempt comes back 401 (token expired / just-revoked
 * after a role change), it force-refreshes the token once and retries —
 * covers the common case of a token going stale mid-session without the
 * user having to manually reload.
 */
export async function apiFetch(path, { method = 'GET', body, headers = {}, ...rest } = {}) {
  const url = path.startsWith('/') ? `${FUNCTIONS_BASE}${path}` : `${FUNCTIONS_BASE}/${path}`;

  const doFetch = async (forceRefresh) => {
    const token = await getToken(forceRefresh);
    return fetch(url, {
      method,
      headers: {
        'Content-Type': 'application/json',
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
        ...headers,
      },
      body: body !== undefined ? JSON.stringify(body) : undefined,
      ...rest,
    });
  };

  let res = await doFetch(false);
  if (res.status === 401 && auth.currentUser) {
    res = await doFetch(true);
  }

  const raw = await res.clone().text().catch(() => '');
  let data = null;
  try {
    data = raw ? JSON.parse(raw) : null;
  } catch {
    data = null;
  }
  if (!res.ok) {
    // Our own functions answer { ok:false, error }. When a Function crashes
    // BEFORE our code runs (bad import, wrong Node version, ...) Netlify
    // answers 502 with { errorType, errorMessage } — surface that, it is the
    // actual reason.
    const platformReason = data?.errorMessage ? `${data.errorType || 'Error'}: ${String(data.errorMessage).slice(0, 260)}` : '';
    const fallback =
      res.status >= 502 && res.status <= 504
        ? `Server function crash (${res.status})${platformReason ? ` — ${platformReason}` : raw && !raw.trim().startsWith('<') ? ` — ${raw.slice(0, 200)}` : ''}. /.netlify/functions/admin-health should also be checked.`
        : `Request failed with status ${res.status}`;
    const error = new Error(data?.error || fallback);
    error.status = res.status;
    error.details = data?.details;
    error.quotaExceeded = !!data?.quotaExceeded; // Free-plan daily limit hit → UI offers the Orbit plan
    throw error;
  }
  return data?.data ?? data;
}

export const api = {
  get: (path, opts) => apiFetch(path, { ...opts, method: 'GET' }),
  post: (path, body, opts) => apiFetch(path, { ...opts, method: 'POST', body }),
  put: (path, body, opts) => apiFetch(path, { ...opts, method: 'PUT', body }),
  patch: (path, body, opts) => apiFetch(path, { ...opts, method: 'PATCH', body }),
  delete: (path, opts) => apiFetch(path, { ...opts, method: 'DELETE' }),
};
