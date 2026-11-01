import { config } from './config';

export class ApiError extends Error {
  constructor(message, { status = 0, code = null, details = null } = {}) {
    super(message);
    this.name = 'ApiError';
    this.status = status;
    this.code = code;
    this.details = details;
  }
}

// The API answers errors as { error: { code, message, details } }. Validation
// failures (VALIDATION_FAILED) carry a generic message; the readable reasons are
// in details[].message, so those are shown instead.
function toApiError(res, data) {
  const e = data && typeof data === 'object' ? (data.error && typeof data.error === 'object' ? data.error : data) : null;
  const details = e?.details ?? null;
  let msg = e?.message || (typeof data?.error === 'string' ? data.error : null);
  if (e?.code === 'VALIDATION_FAILED' && Array.isArray(details)) {
    const reasons = details.map((d) => d?.message).filter(Boolean);
    if (reasons.length) msg = reasons.join(' ');
  }
  return new ApiError(msg || `Request failed (${res.status})`, {
    status: res.status,
    code: e?.code ?? null,
    details,
  });
}

// JSON client for the live API. When a session store is given, its token is
// sent as a Bearer token and a 401 response clears the session. A per-call
// `token` option overrides the session token.
export function createHttp(session) {
  async function request(method, path, { body, query, signal, token: callToken } = {}) {
    const url = new URL(config.apiBaseUrl + path, window.location.origin);
    if (query) {
      for (const [k, v] of Object.entries(query)) {
        if (v !== undefined && v !== null && v !== '') url.searchParams.set(k, v);
      }
    }
    const headers = { Accept: 'application/json' };
    const isForm = typeof FormData !== 'undefined' && body instanceof FormData;
    if (body !== undefined && !isForm) headers['Content-Type'] = 'application/json';
    const token = callToken ?? session?.get()?.token;
    if (token) headers.Authorization = `Bearer ${token}`;

    let res;
    try {
      res = await fetch(url, {
        method,
        headers,
        body: body === undefined ? undefined : isForm ? body : JSON.stringify(body),
        signal,
      });
    } catch (e) {
      if (e.name === 'AbortError') throw e;
      throw new ApiError('Network error. Check your connection and try again.', { code: 'network' });
    }

    const text = await res.text();
    let data = null;
    try {
      data = text ? JSON.parse(text) : null;
    } catch {
      data = text;
    }

    if (!res.ok) {
      if (res.status === 401 && session) session.clear();
      throw toApiError(res, data);
    }
    return data;
  }

  return {
    get: (path, opts) => request('GET', path, opts),
    post: (path, body, opts) => request('POST', path, { ...opts, body }),
    put: (path, body, opts) => request('PUT', path, { ...opts, body }),
    patch: (path, body, opts) => request('PATCH', path, { ...opts, body }),
    del: (path, opts) => request('DELETE', path, opts),
  };
}
