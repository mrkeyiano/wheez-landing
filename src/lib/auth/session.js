// Persistent auth session per surface (customer, vendor, admin), kept in
// localStorage so a reload keeps the user signed in.
//
// Session shape: { token, refreshToken?, user, expiresAt? (ms epoch of the access token), ...extra }
export function createSession(name) {
  const key = `wheez:session:${name}`;
  const listeners = new Set();

  function read() {
    try {
      const raw = localStorage.getItem(key);
      if (!raw) return null;
      const s = JSON.parse(raw);
      if (!s || !s.token) return null;
      // An expired access token is kept while a refresh token can renew it.
      if (s.expiresAt && Date.now() >= s.expiresAt && !s.refreshToken) {
        localStorage.removeItem(key);
        return null;
      }
      return s;
    } catch {
      return null;
    }
  }

  function emit() {
    const s = read();
    listeners.forEach((fn) => fn(s));
  }

  // Other tabs signing in or out.
  window.addEventListener('storage', (e) => {
    if (e.key === key) emit();
  });

  return {
    get: read,
    set(session) {
      try {
        localStorage.setItem(key, JSON.stringify(session));
      } catch {
        // Storage can be unavailable (private mode); the session then lasts for this page only.
      }
      emit();
    },
    update(patch) {
      const s = read();
      if (s) this.set({ ...s, ...patch });
    },
    clear() {
      try {
        localStorage.removeItem(key);
      } catch {
        // ignore
      }
      emit();
    },
    subscribe(fn) {
      listeners.add(fn);
      return () => listeners.delete(fn);
    },
  };
}

export const customerSession = createSession('customer');
export const vendorSession = createSession('vendor');
export const adminSession = createSession('admin');
