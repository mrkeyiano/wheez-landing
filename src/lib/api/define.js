import { config } from '../config';

// Builds an API module where each call goes to the live endpoint, or to the
// matching mock handler (same name) while VITE_USE_MOCKS is on. Mocks are
// loaded lazily, so live builds never download the fixtures.
export function defineApi(loadMocks, live) {
  const api = {};
  for (const [name, call] of Object.entries(live)) {
    api[name] = async (...args) => {
      if (config.useMocks) {
        const mocks = await loadMocks();
        if (typeof mocks[name] !== 'function') throw new Error(`No mock handler for "${name}"`);
        return mocks[name](...args);
      }
      return call(...args);
    };
  }
  return api;
}
