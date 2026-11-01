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

// Session fields from a token response: { accessToken, refreshToken?, expiresIn? (s) }.
export function tokenFields(res) {
  return {
    token: res.accessToken ?? res.token,
    ...(res.refreshToken ? { refreshToken: res.refreshToken } : {}),
    ...(res.expiresIn ? { expiresAt: Date.now() + res.expiresIn * 1000 } : {}),
  };
}

const apiUrl = (path, query) => {
  const url = new URL(config.apiBaseUrl + path, window.location.origin);
  for (const [k, v] of Object.entries(query || {})) {
    if (v !== undefined && v !== null && v !== '') url.searchParams.set(k, v);
  }
  return url;
};

// JSON client for the live API.
//
// With a session store, its token is sent as a Bearer token. When the session
// has a refresh token and `refreshPath` is given, an expired token is refreshed
// before the call and a 401 triggers one refresh + retry; concurrent calls share
// that refresh (the API rotates refresh tokens, so two refreshes would race).
// Otherwise a 401 clears the session.
//
// Per-call options: query, signal, token (overrides the session token),
// idempotencyKey, ifMatch, withEtag (resolve to { data, etag }).
export function createHttp(session, { refreshPath } = {}) {
  let refreshing = null;

  function refresh() {
    const s = session?.get();
    if (!refreshPath || !s?.refreshToken) return Promise.resolve(false);
    if (!refreshing) {
      refreshing = fetch(apiUrl(refreshPath), {
        method: 'POST',
        headers: { Accept: 'application/json', 'Content-Type': 'application/json' },
        body: JSON.stringify({ refreshToken: s.refreshToken }),
      })
        .then(async (res) => {
          if (!res.ok) return false;
          session.update(tokenFields(await res.json()));
          return true;
        })
        .catch(() => false)
        .finally(() => {
          refreshing = null;
        });
    }
    return refreshing;
  }

  async function request(method, path, opts = {}, retried = false) {
    const { body, query, signal, token: callToken, idempotencyKey, ifMatch, withEtag } = opts;
    const s = session?.get();
    if (!callToken && s?.expiresAt && Date.now() >= s.expiresAt - 30000 && s.refreshToken) await refresh();

    const headers = { Accept: 'application/json' };
    const isForm = typeof FormData !== 'undefined' && body instanceof FormData;
    if (body !== undefined && !isForm) headers['Content-Type'] = 'application/json';
    const token = callToken ?? session?.get()?.token;
    if (token) headers.Authorization = `Bearer ${token}`;
    if (idempotencyKey) headers['Idempotency-Key'] = idempotencyKey;
    if (ifMatch) headers['If-Match'] = ifMatch;

    let res;
    try {
      res = await fetch(apiUrl(path, query), {
        method,
        headers,
        body: body === undefined ? undefined : isForm ? body : JSON.stringify(body),
        signal,
      });
    } catch (e) {
      if (e.name === 'AbortError') throw e;
      throw new ApiError('Network error. Check your connection and try again.', { code: 'network' });
    }

    if (res.status === 401 && session && !callToken) {
      if (!retried && (await refresh())) return request(method, path, opts, true);
      session.clear();
    }

    const text = await res.text();
    let data = null;
    try {
      data = text ? JSON.parse(text) : null;
    } catch {
      data = text;
    }
    if (!res.ok) throw toApiError(res, data);
    return withEtag ? { data, etag: res.headers.get('ETag') } : data;
  }

  // Server-sent events from `path`. fetch() is used instead of EventSource so the
  // Bearer token can be sent. Reconnects with backoff (refreshing the token when
  // it has expired) until the returned function is called.
  function stream(path, onEvent, { query } = {}) {
    const ctl = new AbortController();
    (async () => {
      let refreshed = false;
      for (let wait = 1000; !ctl.signal.aborted; wait = Math.min(wait * 2, 30000)) {
        try {
          const token = session?.get()?.token;
          if (session && !token) return;
          const res = await fetch(apiUrl(path, query), {
            headers: { Accept: 'text/event-stream', ...(token ? { Authorization: `Bearer ${token}` } : {}) },
            signal: ctl.signal,
          });
          if (res.status === 401) {
            if (!refreshed && (await refresh())) {
              refreshed = true;
              continue;
            }
            session?.clear();
            return;
          }
          if (!res.ok || !res.body) throw new ApiError('Stream failed', { status: res.status });
          wait = 1000;
          refreshed = false;
          const reader = res.body.pipeThrough(new TextDecoderStream()).getReader();
          let buf = '';
          for (;;) {
            const { done, value } = await reader.read();
            if (done) break;
            buf += value.replace(/\r\n?/g, '\n');
            let i;
            while ((i = buf.indexOf('\n\n')) !== -1) {
              const chunk = buf.slice(0, i);
              buf = buf.slice(i + 2);
              let event = 'message';
              const lines = [];
              for (const line of chunk.split('\n')) {
                if (line.startsWith('event:')) event = line.slice(6).trim();
                else if (line.startsWith('data:')) lines.push(line.slice(5).replace(/^ /, ''));
              }
              if (!lines.length) continue;
              const raw = lines.join('\n');
              let data = raw;
              try {
                data = JSON.parse(raw);
              } catch {
                // plain-text event
              }
              onEvent(event, data);
            }
          }
        } catch (e) {
          if (ctl.signal.aborted) return;
        }
        await new Promise((r) => setTimeout(r, wait));
      }
    })();
    return () => ctl.abort();
  }

  return {
    get: (path, opts) => request('GET', path, opts),
    post: (path, body, opts) => request('POST', path, { ...opts, body }),
    put: (path, body, opts) => request('PUT', path, { ...opts, body }),
    patch: (path, body, opts) => request('PATCH', path, { ...opts, body }),
    del: (path, opts) => request('DELETE', path, opts),
    stream,
    refresh,
  };
}
