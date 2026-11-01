import { defineApi } from './define';
import { createHttp } from '../http';
import { adminSession } from '../auth/session';

// Operations dashboard API. Contract: docs/api/admin.md
const http = createHttp(adminSession);
const B = '/v1/admin';

export const adminApi = defineApi(() => import('../../mocks/admin/handlers.js'), {
  // Auth
  login: ({ email, password }) => http.post(`${B}/auth/login`, { email, password }),
  logout: () => http.post(`${B}/auth/logout`),
  me: () => http.get(`${B}/auth/me`),

  // Everything the dashboard needs on load
  bootstrap: () => http.get(`${B}/bootstrap`),

  // Orders
  cancelOrder: ({ orderId }) => http.post(`${B}/orders/${orderId}/cancel`),
  addOrderNote: ({ orderId, text }) => http.post(`${B}/orders/${orderId}/notes`, { text }),
  renotifyStore: ({ orderId }) => http.post(`${B}/orders/${orderId}/renotify-store`),
  applyIssueFallback: ({ orderId, issueId }) =>
    http.post(`${B}/orders/${orderId}/issues/${issueId}/apply-fallback`),
  createRefund: ({ orderId, amount, type }) => http.post(`${B}/orders/${orderId}/refunds`, { amount, type }),
  approveRefund: ({ refundId }) => http.post(`${B}/refunds/${refundId}/approve`),

  // Dispatch
  retryDispatch: ({ orderId }) => http.post(`${B}/orders/${orderId}/dispatch/retry`),
  assignRider: ({ orderId, ...body }) => http.post(`${B}/orders/${orderId}/dispatch/assign`, body),

  // Cart review
  approveReview: ({ reviewId, ...body }) => http.post(`${B}/reviews/${reviewId}/approve`, body),
  rejectReview: ({ reviewId, reason }) => http.post(`${B}/reviews/${reviewId}/reject`, { reason }),
  requestReupload: ({ reviewId, message }) =>
    http.post(`${B}/reviews/${reviewId}/request-reupload`, { message }),
  requestPrescription: ({ reviewId }) => http.post(`${B}/reviews/${reviewId}/request-prescription`),
  verifyPrescription: ({ reviewId, verified }) =>
    http.post(`${B}/reviews/${reviewId}/prescription`, { verified }),

  // Disputes
  settleDispute: ({ disputeId, outcome }) => http.post(`${B}/disputes/${disputeId}/settle`, { outcome }),

  // Stores
  setStorePaused: ({ storeId, paused }) => http.post(`${B}/stores/${storeId}/${paused ? 'pause' : 'activate'}`),
  reopenStore: ({ storeId }) => http.post(`${B}/stores/${storeId}/reopen`),
  renewStoreDocument: ({ storeId, document, expires }) =>
    http.post(`${B}/stores/${storeId}/documents/renew`, { document, expires }),
  remindStoreDocument: ({ storeId, document }) =>
    http.post(`${B}/stores/${storeId}/documents/remind`, { document }),
  retryStorePayout: ({ storeId }) => http.post(`${B}/stores/${storeId}/payouts/retry`),

  // Vendor applications (submitted on the website)
  approveApplication: ({ id, commissionPct }) =>
    http.post(`${B}/applications/${id}/approve`, commissionPct == null ? {} : { commissionPct }),
  requestApplicationInfo: ({ id, items, message }) =>
    http.post(`${B}/applications/${id}/request-info`, { items, message }),
  rejectApplication: ({ id, reason }) => http.post(`${B}/applications/${id}/reject`, { reason }),
  resendApplicationLogin: ({ id }) => http.post(`${B}/applications/${id}/resend-login`),

  // Customers
  setCustomerBlocked: ({ customerId, blocked }) =>
    http.post(`${B}/customers/${customerId}/${blocked ? 'block' : 'unblock'}`),

  // Platforms & courier partners
  updatePlatform: ({ key, ...patch }) => http.patch(`${B}/platforms/${key}`, patch),
  addPlatform: ({ key, name }) => http.post(`${B}/platforms`, { key, name }),
  setPartnerEnabled: ({ partnerId, enabled }) => http.patch(`${B}/partners/${partnerId}`, { enabled }),
  reconnectPartner: ({ partnerId }) => http.post(`${B}/partners/${partnerId}/reconnect`),

  // Notifications
  resendNotification: ({ type, channel }) => http.post(`${B}/notifications/resend`, { type, channel }),
  saveTemplate: ({ name, body }) => http.put(`${B}/templates/${encodeURIComponent(name)}`, { body }),

  // App banners
  createBanner: (banner) => http.post(`${B}/banners`, banner),
  updateBanner: ({ id, ...patch }) => http.patch(`${B}/banners/${id}`, patch),
  deleteBanner: ({ id }) => http.del(`${B}/banners/${id}`),

  // Settings & team
  saveSettings: ({ settings }) => http.put(`${B}/settings`, settings),
  inviteTeamMember: ({ name, email, role }) => http.post(`${B}/team/invites`, { name, email, role }),
  testWebhook: ({ provider }) => http.post(`${B}/integrations/${provider}/test-webhook`),
  rotateKeys: ({ provider }) => http.post(`${B}/integrations/${provider}/rotate-keys`),
});

export default adminApi;
