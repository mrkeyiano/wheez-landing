// Mock implementation of src/lib/api/admin.js, backed by the JSON fixtures.
import catalog from './catalog.json';
import adminConfig from './config.json';
import orders from './orders.json';
import applications from './applications.json';
import { respond, fail, mockToken, sessionExpiry } from '../util';
import { adminSession } from '../../lib/auth/session';

const ok = (extra = {}) => respond({ ok: true, ...extra }, 250);

function member(email) {
  const e = String(email || '').trim().toLowerCase();
  return adminConfig.team.find((m) => m.email.toLowerCase() === e);
}

// Any of the fixture team emails, with any password of 8+ characters.
export async function login({ email, password }) {
  const m = member(email);
  if (!m) return fail('No admin account with that email', { status: 404, code: 'unknown_email' });
  if (String(password || '').length < 8)
    return fail('Wrong email or password', { status: 401, code: 'invalid_credentials' });
  return respond({ token: mockToken('admin'), user: { ...m }, expiresAt: sessionExpiry() });
}

export const logout = () => ok();

export async function me() {
  const s = adminSession.get();
  const m = s && member(s.user?.email);
  if (!m) return fail('Session expired', { status: 401, code: 'unauthorized' });
  return respond({ user: { ...m } }, 150);
}

export const bootstrap = () =>
  respond(
    {
      catalog,
      config: adminConfig,
      seed: orders,
      applications,
    },
    0,
  );

// Actions: the dashboard updates optimistically, the mock just acknowledges.
export const cancelOrder = () => ok();
export const addOrderNote = () => ok();
export const renotifyStore = () => ok();
export const applyIssueFallback = () => ok();
export const createRefund = () => ok({ status: 'Initiated' });
export const approveRefund = () => ok({ status: 'Processing' });
export const retryDispatch = () => ok();
export const assignRider = () => ok();
export const approveReview = () => ok();
export const rejectReview = () => ok();
export const requestReupload = () => ok();
export const requestPrescription = () => ok();
export const verifyPrescription = () => ok();
export const settleDispute = () => ok();
export const setStorePaused = () => ok();
export const reopenStore = () => ok();
export const renewStoreDocument = () => ok();
export const remindStoreDocument = () => ok();
export const retryStorePayout = () => ok({ status: 'Paid' });
export const approveApplication = ({ id }) =>
  ok({ status: 'Approved', storeId: 'ap' + String(id).slice(-4) });
export const requestApplicationInfo = () => ok({ status: 'Needs info' });
export const rejectApplication = () => ok({ status: 'Rejected' });
export const resendApplicationLogin = () => ok();
export const setCustomerBlocked = () => ok();
export const updatePlatform = () => ok();
export const addPlatform = () => ok();
export const setPartnerEnabled = () => ok();
export const reconnectPartner = () => ok({ status: 'Connected' });
export const resendNotification = () => ok();
export const saveTemplate = () => ok();
export const createBanner = () => ok();
export const updateBanner = () => ok();
export const deleteBanner = () => ok();
export const saveSettings = () => ok();
export const inviteTeamMember = () => ok({ status: 'Invited' });
export const testWebhook = () => ok({ latencyMs: 182 });
export const rotateKeys = () => ok();
