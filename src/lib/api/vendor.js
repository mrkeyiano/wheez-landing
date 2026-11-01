import { defineApi } from './define';
import { createHttp, ApiError } from '../http';
import { config } from '../config';
import { vendorSession } from '../auth/session';

// Vendor (store) app API. Contract: docs/api/vendor.md
// Paths follow the backend spec (https://wheez-api.civai.co/docs/json) where it has the call.
const http = createHttp(vendorSession);
const o = (id) => `/v1/vendor/orders/${encodeURIComponent(id)}`;
const list = (r) => (Array.isArray(r) ? r : r?.items || r?.orders || r?.data || []);
// Calls that are not in the backend spec yet must not break loading the app.
const soft = (p) => p.catch((e) => (e?.status === 401 ? Promise.reject(e) : null));

// Workspace = everything the app renders, assembled from the spec's read endpoints.
// Each response is expected in the fixture shape (src/mocks/vendor/workspace.json).
async function getWorkspace() {
  const [store, staff, fresh, active, done, money, inbox, support] = await Promise.all([
    http.get('/v1/vendor/store'),
    http.get('/v1/vendor/staff'),
    http.get('/v1/vendor/orders', { query: { tab: 'new' } }),
    http.get('/v1/vendor/orders', { query: { tab: 'active' } }),
    http.get('/v1/vendor/orders', { query: { tab: 'done' } }),
    http.get('/v1/vendor/settlements'),
    soft(http.get('/v1/vendor/inbox')),
    soft(http.get('/v1/vendor/support/messages')),
  ]);
  return {
    store: store?.store || store,
    staff: list(staff),
    orders: [...list(fresh), ...list(active), ...list(done)],
    money: money?.money || money,
    stats: store?.stats,
    inbox: list(inbox),
    unread: inbox?.unread ?? 0,
    support: list(support),
  };
}

// Server-sent events from GET /v1/vendor/stream. fetch() is used instead of
// EventSource so the Bearer token can be sent. Returns a function that closes it.
function stream(onEvent) {
  const ctl = new AbortController();
  (async () => {
    for (let wait = 1000; !ctl.signal.aborted; wait = Math.min(wait * 2, 30000)) {
      try {
        const token = vendorSession.get()?.token;
        if (!token) return;
        const res = await fetch(config.apiBaseUrl + '/v1/vendor/stream', {
          headers: { Accept: 'text/event-stream', Authorization: `Bearer ${token}` },
          signal: ctl.signal,
        });
        if (res.status === 401) {
          vendorSession.clear();
          return;
        }
        if (!res.ok || !res.body) throw new ApiError('Stream failed', { status: res.status });
        wait = 1000;
        const reader = res.body.pipeThrough(new TextDecoderStream()).getReader();
        let buf = '';
        for (;;) {
          const { value, done } = await reader.read();
          if (done) break;
          buf += value;
          let i;
          while ((i = buf.indexOf('\n\n')) >= 0) {
            const chunk = buf.slice(0, i);
            buf = buf.slice(i + 2);
            let type = 'message';
            let data = '';
            for (const line of chunk.split('\n')) {
              if (line.startsWith('event:')) type = line.slice(6).trim();
              else if (line.startsWith('data:')) data += line.slice(5).trim();
            }
            if (!data) continue;
            try {
              const payload = JSON.parse(data);
              onEvent({ type: payload.type || type, ...payload });
            } catch {
              // ignore malformed events
            }
          }
        }
      } catch (e) {
        if (ctl.signal.aborted) return;
      }
      await new Promise((r) => setTimeout(r, wait));
    }
  })();
  return () => ctl.abort();
}

export const vendorApi = defineApi(() => import('../../mocks/vendor/handlers.js'), {
  // Session + workspace needed to render the app. Signed out or pending: no workspace.
  async bootstrap() {
    const session = vendorSession.get();
    if (!session || session.application?.status === 'pending') return { session, workspace: null };
    try {
      return { session, workspace: await getWorkspace() };
    } catch (e) {
      if (e.status === 401) return { session: null, workspace: null }; // expired: session already cleared
      throw e;
    }
  },
  getWorkspace,
  stream,

  // Auth
  requestOtp: (phone) => http.post('/v1/vendor/auth/otp/request', { phone }),
  async verifyOtp(challengeId, code, vendorId) {
    const r = await http.post('/v1/vendor/auth/otp/verify', { challengeId, code, vendorId });
    return { ...r, token: r?.token || r?.accessToken };
  },
  selectStaff: (staffId) => http.post('/v1/vendor/auth/staff', { staffId }),
  logout: () => http.post('/v1/vendor/auth/logout'),

  // Orders
  acceptOrder: (id, prepMinutes) => http.post(`${o(id)}/accept`, { prepMinutes }),
  acceptPartial: (id, unavailableLineIds, extra = {}) =>
    http.post(`${o(id)}/accept-partial`, { unavailableLineIds, ...extra }),
  declineOrder: (id, reason, note) => http.post(`${o(id)}/decline`, { reason, note }),
  markReady: (id, body) => http.post(`${o(id)}/ready`, body),
  extendPrep: (id, minutes) => http.post(`${o(id)}/extend`, { minutes }),
  handOver: (id, code) => http.post(`${o(id)}/handover`, { code }),
  reportRider: (id, reason) => http.post(`${o(id)}/rider/report`, { reason }),
  approvePrescription: (id, checks) => http.post(`${o(id)}/prescription/approve`, { checks }),
  reportItemIssue: (id, issue) => http.post(`${o(id)}/item-issue`, issue),
  sendOrderMessage: (id, text) => http.post(`${o(id)}/messages`, { text }),

  // Store & staff
  updateStore: (patch) => http.patch('/v1/vendor/store', patch),
  addStaff: (staff) => http.post('/v1/vendor/staff', staff),
  removeStaff: (id) => http.del(`/v1/vendor/staff/${encodeURIComponent(id)}`),

  // Money
  setPayoutSchedule: (schedule) => http.put('/v1/vendor/settlements/schedule', { schedule }),
  disputeDeduction: (orderId) => http.post('/v1/vendor/settlements/disputes', { orderId }),

  // Inbox & support
  markInboxRead: () => http.post('/v1/vendor/inbox/read'),
  sendSupportMessage: (text) => http.post('/v1/vendor/support/messages', { text }),
});

export default vendorApi;
