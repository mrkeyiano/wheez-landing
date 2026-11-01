// Mock implementation of src/lib/api/vendor.js, backed by the JSON fixtures.
import { vendorSession } from '../../lib/auth/session';
import { respond, fail, mockToken, sessionExpiry } from '../util';
import workspace from './workspace.json';
import accounts from './accounts.json';

const digits = (p) => String(p || '').replace(/\D/g, '');
const ok = (extra = {}) => respond({ ok: true, ...extra });
// The workspace plus the pending-application sample used by the demo panel.
const demoWorkspace = () => ({
  ...workspace,
  demo: { ...workspace.demo, pendingApplication: accounts.pendingApplication },
});
// challengeId -> phone, for the OTP flow.
const challenges = new Map();

// Mock mode always hands out the demo workspace so the demo panel works before signing in.
export function bootstrap() {
  return respond({ session: vendorSession.get(), workspace: demoWorkspace() }, 0);
}
export const getWorkspace = () => respond(demoWorkspace());
// No live events with mocks: new orders come from the demo panel.
export const stream = () => () => {};

// Auth
export async function requestOtp(phone) {
  if (digits(phone).length < 10) return fail('Enter your full phone number.', { status: 422 });
  const challengeId = 'ch_' + Math.random().toString(36).slice(2, 10);
  challenges.set(challengeId, digits(phone).slice(-10));
  return respond({ challengeId, expiresIn: 300 });
}

export async function verifyOtp(challengeId, code) {
  if (digits(code).length !== 6 || code === accounts.invalidCode) {
    return fail('That code is not correct. Try again.', { status: 422, code: 'invalid_code' });
  }
  const phone = challenges.get(challengeId);
  if (!phone) return fail('That code has expired. Send a new one.', { status: 422, code: 'expired' });
  const token = mockToken('vendor');
  if (accounts.pendingPhones.includes(phone)) {
    return respond({
      token,
      expiresAt: sessionExpiry(),
      application: accounts.pendingApplication,
      store: null,
      staff: [],
    });
  }
  const { id, name, area } = workspace.store;
  return respond({
    token,
    expiresAt: sessionExpiry(),
    application: { status: 'approved' },
    store: { id, name, area },
    staff: workspace.staff,
    workspace: demoWorkspace(),
  });
}

export async function selectStaff(staffId) {
  const staff = workspace.staff.find((s) => s.id === staffId);
  if (!staff) return fail('Staff member not found', { status: 404 });
  return respond({ token: mockToken('vendor_staff'), expiresAt: sessionExpiry(), user: staff });
}

export const logout = () => ok();

// Orders
export const acceptOrder = () => ok();
export const acceptPartial = () => ok();
export const declineOrder = () => ok();
export const markReady = () => ok();
export const extendPrep = () => ok();
export const handOver = () => ok();
export const reportRider = () => ok();
export const approvePrescription = () => ok();
export const reportItemIssue = () => ok();
export const sendOrderMessage = () => ok();

// Store & staff
export const updateStore = () => ok();
export async function addStaff({ phone, role }) {
  if (digits(phone).length < 10) return fail('Enter a full phone number.', { status: 422 });
  return respond({ id: 'sf_' + Math.random().toString(36).slice(2, 8), name: 'New staff', role, phone });
}
export const removeStaff = () => ok();

// Money
export const setPayoutSchedule = () => ok();
export const disputeDeduction = () => ok();

// Inbox & support (the design's canned replies and timings)
export const markInboxRead = () => ok();
export async function sendSupportMessage(text) {
  const update = /update my store/i.test(text);
  const reply = update ? accounts.supportReplies.storeUpdate : accounts.supportReplies.default;
  return respond({ reply: { me: false, text: reply } }, update ? 1000 : 1100);
}
