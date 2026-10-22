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

// Mock mode always hands out the demo workspace so the demo panel works
// before signing in.
export function bootstrap() {
  return respond({ session: vendorSession.get(), workspace: demoWorkspace() }, 0);
}

export async function requestOtp(phone) {
  if (digits(phone).length < 10) return fail('Enter your phone number', { status: 422 });
  return ok({ expiresIn: 300 });
}

export async function verifyOtp(phone, code) {
  if (digits(code).length !== 6 || code === accounts.invalidCode) {
    return fail('That code is not correct. Try again.', { status: 401, code: 'invalid_code' });
  }
  const token = mockToken('vendor');
  if (accounts.pendingPhones.includes(digits(phone))) {
    return respond({
      token,
      expiresAt: sessionExpiry(),
      application: accounts.pendingApplication,
      store: null,
      staff: [],
    });
  }
  return respond({
    token,
    expiresAt: sessionExpiry(),
    application: { status: 'approved' },
    store: { id: workspace.store.id, name: workspace.store.name, branch: workspace.store.branch },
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
export const getWorkspace = () => respond(workspace);

// Orders
export const acceptOrder = () => ok();
export const declineOrder = () => ok();
export const reportItemIssue = () => ok();
export const startPreparing = () => ok();
export const extendPrep = () => ok();
export const markReady = () => ok();
export const verifyRider = () => ok();
export const handOver = () => ok();
export const reportRider = () => ok();
export const acceptPrescription = () => ok();
export const saveOrderPhoto = () => ok();

// Store & menu
export const setStoreStatus = () => ok();
export const setItemAvailability = () => ok();
export const addMenuItem = () => ok();
export const addMenuCategory = () => ok();
export const switchBranch = () => ok();
export const updateSettings = () => ok();
export const addStaff = () => ok();
export const removeStaff = () => ok();
export const uploadDocument = () => ok();

// Earnings
export const setPayoutSchedule = () => ok();
export const requestBankOtp = () => ok({ sentTo: workspace.store.ownerPhone });
export async function resolveBankAccount(accountNumber) {
  if (digits(accountNumber).length !== 10) return fail('Enter a 10-digit account number', { status: 422 });
  return respond({ accountName: accounts.bankAccountName, bankName: accounts.bankName }, 300);
}
export async function verifyBankAccount({ accountNumber, code }) {
  if (digits(code).length < 6 || code === accounts.invalidCode)
    return fail('That code is not correct', { status: 422, code: 'invalid_code' });
  return respond({ bank: `${accounts.bankName} •••• ${digits(accountNumber).slice(-4)}` });
}
export const disputeRefund = () => ok();

// Growth & support
export const setPromotion = () => ok();
export const replyToReview = () => ok();
export async function sendSupportMessage() {
  return respond({ reply: { me: false, text: 'Thanks. A wheez agent will reply within 2 minutes.' } }, 1200);
}
