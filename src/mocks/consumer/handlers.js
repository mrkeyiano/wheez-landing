// Mock implementations of src/lib/api/consumer.js, answered from the JSON
// fixtures with the timings the design uses.
import bootstrapData from './bootstrap.json';
import customer from './customer.json';
import { respond, fail, mockToken, sessionExpiry } from '../util';

const phoneOk = (p) => /^0?[789][01]\d{8}$/.test(String(p || ''));

export const bootstrap = () => respond(bootstrapData, 0);

export async function requestOtp(phone) {
  if (!phoneOk(phone)) return fail('Enter a valid Nigerian phone number.', { code: 'invalid_phone' });
  return respond({ sent: true, expiresIn: 300 });
}

// Any 6-digit code works except 000000.
export async function verifyOtp(phone, code) {
  if (!/^\d{6}$/.test(String(code)) || code === '000000') {
    return fail("That code isn't right. Check the SMS and try again.", { status: 401, code: 'invalid_code', ms: 1200 });
  }
  const local = String(phone).replace(/^0?/, '0');
  return respond({ token: mockToken('cus'), expiresAt: sessionExpiry(), user: { ...customer, phone: local } }, 1200);
}

export const logout = () => respond({ ok: true }, 0);

export async function requestPlatformOtp(platform, phone) {
  if (!phoneOk(phone)) return fail('Enter a valid phone number.', { code: 'invalid_phone' });
  return respond({ sent: true });
}

export async function connectPlatform(platform, { code } = {}) {
  if (code === '000000') return fail("That code isn't right.", { status: 401, code: 'invalid_code', ms: 1800 });
  const carts = Object.keys(bootstrapData.carts).filter((id) => bootstrapData.carts[id].platform === platform);
  return respond({ connected: true, platform, cartIds: carts }, 1800);
}

export const refreshCarts = () => respond({ ok: true }, 1500);

// The demo picks which sample screenshot was "uploaded"; the result says what the reader found:
// clear | review | blurry (unreadable) | branch | notonwiz
export async function readScreenshot({ sample } = {}) {
  const result = ['clear', 'review', 'branch', 'notonwiz'].includes(sample) ? sample : 'unreadable';
  return respond({ result, cartId: result === 'clear' || result === 'branch' ? 'shot' : null }, 2600);
}

export async function checkCoverage(address) {
  const covered = bootstrapData.coverageAreas.some((c) => String(address || '').includes(c));
  return respond({ covered }, 900);
}

export const joinWaitlist = (payload) => respond({ ok: true, ...payload });

export const saveAddress = (address) => respond({ ...address });

export const confirmPayment = (payload) => respond({ status: 'paid', ...payload }, 3000);

export const confirmTopup = (orderNo, amount) => respond({ status: 'received', orderNo, amount }, 3000);

export const sendIssueMessage = () =>
  respond({ reply: 'Noted. Tap your choice above so we can update the order.' }, 1400);

export const reportProblem = (orderNo) => respond({ caseId: '#' + orderNo + '-C1', status: 'open' });

export const updatePreferences = (prefs) => respond({ ...prefs }, 200);
