// Builds an API module. Every call goes to the live API, except the ones listed
// in `pending`: those have no backend endpoint yet, so they're answered by the
// mock handler of the same name until the backend adds them. Mocks are loaded
// lazily, so a module with nothing pending never downloads them. Every call
// returns a promise.
export function defineApi(loadMocks, live, { pending = [] } = {}) {
  const api = {};
  for (const [name, call] of Object.entries(live)) {
    api[name] = pending.includes(name)
      ? async (...args) => {
          const mocks = await loadMocks();
          if (typeof mocks[name] !== 'function') throw new Error(`No mock handler for "${name}"`);
          return mocks[name](...args);
        }
      : async (...args) => call(...args);
  }
  return api;
}
