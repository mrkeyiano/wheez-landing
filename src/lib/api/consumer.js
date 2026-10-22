import { defineApi } from './define';
import { createHttp } from '../http';
import { customerSession } from '../auth/session';

// Customer app API. Contract: docs/api/consumer.md
const http = createHttp(customerSession);

export const consumerApi = defineApi(() => import('../../mocks/consumer/handlers.js'), {
  // Everything the app needs to render: carts, platforms, addresses, past orders, coverage.
  bootstrap: () => http.get('/v1/app/bootstrap'),

  // Auth: phone number + one-time code.
  requestOtp: (phone) => http.post('/v1/auth/otp/request', { phone }),
  verifyOtp: (phone, code) => http.post('/v1/auth/otp/verify', { phone, code }),
  logout: () => http.post('/v1/auth/logout'),

  // Linking a delivery app account (Chowdeck, Glovo, Heyfood).
  requestPlatformOtp: (platform, phone) => http.post(`/v1/platforms/${platform}/otp`, { phone }),
  connectPlatform: (platform, { phone, code }) => http.post(`/v1/platforms/${platform}/connect`, { phone, code }),

  // Carts and quotes.
  refreshCarts: () => http.post('/v1/carts/refresh'),
  readScreenshot: (payload) => http.post('/v1/carts/screenshot', payload),
  checkCoverage: (addressLine) => http.post('/v1/coverage/check', { address: addressLine }),
  joinWaitlist: (payload) => http.post('/v1/waitlist', payload),
  saveAddress: (address) => http.post('/v1/addresses', address),

  // Orders and payments (Nova Pay transfer).
  confirmPayment: (payload) => http.post('/v1/payments/confirm', payload),
  confirmTopup: (orderNo, amount) => http.post(`/v1/orders/${orderNo}/topup/confirm`, { amount }),
  sendIssueMessage: (orderNo, text) => http.post(`/v1/orders/${orderNo}/issue/messages`, { text }),
  reportProblem: (orderNo, report) => http.post(`/v1/orders/${orderNo}/reports`, report),

  // Profile settings.
  updatePreferences: (prefs) => http.patch('/v1/me/preferences', prefs),
});

export default consumerApi;
