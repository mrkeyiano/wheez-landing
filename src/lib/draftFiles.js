// Picked files can't go in localStorage, so the application forms keep them in
// IndexedDB (which stores File objects as they are) next to their autosaved text.
// Every call resolves quietly when IndexedDB is unavailable (private window, etc.).
const DB = 'wheez-drafts';
const STORE = 'files';

function open() {
  return new Promise((resolve, reject) => {
    if (typeof indexedDB === 'undefined') return reject(new Error('no indexedDB'));
    const req = indexedDB.open(DB, 1);
    req.onupgradeneeded = () => req.result.createObjectStore(STORE);
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
  });
}

async function run(mode, fn) {
  const db = await open();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(STORE, mode);
    const out = fn(tx.objectStore(STORE));
    tx.oncomplete = () => {
      db.close();
      resolve(out?.result);
    };
    tx.onerror = tx.onabort = () => {
      db.close();
      reject(tx.error);
    };
  });
}

export const draftFiles = {
  put: (key, value) => run('readwrite', (s) => s.put(value, key)).catch(() => {}),
  remove: (key) => run('readwrite', (s) => s.delete(key)).catch(() => {}),
  get: (key) => run('readonly', (s) => s.get(key)).catch(() => undefined),
  clear: () => run('readwrite', (s) => s.clear()).catch(() => {}),
};
