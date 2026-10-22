import { config } from '../lib/config';
import { ApiError } from '../lib/http';

// Helpers shared by the mock handlers.

export const delay = (ms = config.mockLatency) => new Promise((r) => setTimeout(r, ms));

// Fixtures are imported as modules; hand out copies so callers can't mutate them.
export const clone = (v) => (typeof structuredClone === 'function' ? structuredClone(v) : JSON.parse(JSON.stringify(v)));

export async function respond(data, ms) {
  await delay(ms);
  return clone(data);
}

export async function fail(message, { status = 400, code = null, ms } = {}) {
  await delay(ms);
  throw new ApiError(message, { status, code });
}

export function mockToken(prefix) {
  const rand = Math.random().toString(36).slice(2) + Date.now().toString(36);
  return `mock_${prefix}_${rand}`;
}

// Mock sessions last 7 days, like a typical refreshable session.
export const sessionExpiry = () => Date.now() + 7 * 24 * 60 * 60 * 1000;
