import { defineApi } from './define';
import { createHttp } from '../http';
import { vendorSession } from '../auth/session';

// Vendor (store) app API. Contract: docs/api/vendor.md
const http = createHttp(vendorSession);
const o = (id) => `/v1/vendor/orders/${encodeURIComponent(id)}`;

export const vendorApi = defineApi(() => import('../../mocks/vendor/handlers.js'), {
  // Session + workspace needed to render the app. Signed out: no workspace.
  async bootstrap() {
    const session = vendorSession.get();
    if (!session || session.application?.status === 'pending') return { session, workspace: null };
    try {
      return { session, workspace: await http.get('/v1/vendor/workspace') };
    } catch (e) {
      if (e.status === 401) return { session: null, workspace: null }; // expired: session already cleared
      throw e;
    }
  },

  // Auth
  requestOtp: (phone) => http.post('/v1/vendor/auth/otp', { phone }),
  verifyOtp: (phone, code) => http.post('/v1/vendor/auth/otp/verify', { phone, code }),
  selectStaff: (staffId) => http.post('/v1/vendor/auth/staff', { staffId }),
  logout: () => http.post('/v1/vendor/auth/logout'),
  getWorkspace: () => http.get('/v1/vendor/workspace'),

  // Orders
  acceptOrder: (id, prepMinutes) => http.post(`${o(id)}/accept`, { prepMinutes }),
  declineOrder: (id, reason) => http.post(`${o(id)}/decline`, { reason }),
  reportItemIssue: (id, issue) => http.post(`${o(id)}/item-issue`, issue),
  startPreparing: (id, prepMinutes) => http.post(`${o(id)}/start`, { prepMinutes }),
  extendPrep: (id, minutes) => http.post(`${o(id)}/extend`, { minutes }),
  markReady: (id, checks) => http.post(`${o(id)}/ready`, { checks }),
  verifyRider: (id) => http.post(`${o(id)}/rider/verify`),
  handOver: (id) => http.post(`${o(id)}/handover`),
  reportRider: (id, reason) => http.post(`${o(id)}/rider/report`, { reason }),
  acceptPrescription: (id, checks) => http.post(`${o(id)}/prescription/accept`, { checks }),
  saveOrderPhoto: (id) => http.post(`${o(id)}/photo`),

  // Store & menu
  setStoreStatus: (status, reopen) => http.put('/v1/vendor/store/status', { status, reopen }),
  setItemAvailability: (name, available) => http.put('/v1/vendor/menu/availability', { name, available }),
  addMenuItem: (item) => http.post('/v1/vendor/menu/items', item),
  addMenuCategory: (name) => http.post('/v1/vendor/menu/categories', { name }),
  switchBranch: (branch) => http.put('/v1/vendor/store/branch', { branch }),
  updateSettings: (patch) => http.patch('/v1/vendor/store/settings', patch),
  addStaff: (staff) => http.post('/v1/vendor/staff', staff),
  removeStaff: (phone) => http.del(`/v1/vendor/staff/${encodeURIComponent(phone)}`),
  uploadDocument: (name) => http.post('/v1/vendor/documents', { name }),

  // Earnings
  setPayoutSchedule: (schedule) => http.put('/v1/vendor/payouts/schedule', { schedule }),
  requestBankOtp: (accountNumber) => http.post('/v1/vendor/bank/otp', { accountNumber }),
  resolveBankAccount: (accountNumber) => http.get('/v1/vendor/bank/resolve', { query: { accountNumber } }),
  verifyBankAccount: (body) => http.post('/v1/vendor/bank/verify', body),
  disputeRefund: (orderId, photos) => http.post('/v1/vendor/disputes', { orderId, photos }),

  // Growth & support
  setPromotion: (key, joined) => http.put(`/v1/vendor/promotions/${encodeURIComponent(key)}`, { joined }),
  replyToReview: (reviewId, text) =>
    http.post(`/v1/vendor/reviews/${encodeURIComponent(reviewId)}/reply`, { text }),
  sendSupportMessage: (text) => http.post('/v1/vendor/support/messages', { text }),
});

export default vendorApi;
