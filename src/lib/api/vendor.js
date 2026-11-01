import { defineApi } from './define';
import { createHttp, tokenFields } from '../http';
import { vendorSession } from '../auth/session';

// Vendor (store) app API. Contract: docs/api/vendor.md
// Paths and bodies follow the backend spec (https://wheez-api.civai.co/docs/json) where it has the call.
// The spec defines no response bodies; responses are read in the vendor SDK shapes
// (VendorOrder, Settlement, VendorStore, VendorStaff, Money { kobo, formatted }) and
// mapped here into the workspace shape the app renders (see docs/api/vendor.md).
// There is no vendor refresh endpoint, so an expired token sends the user back to login.
const http = createHttp(vendorSession);
const o = (id) => `/v1/vendor/orders/${encodeURIComponent(id)}`;
const list = (r) => (Array.isArray(r) ? r : r?.items || r?.orders || r?.data || []);
const naira = (m) => (m == null ? 0 : typeof m === 'number' ? m : (m.kobo ?? 0) / 100);
const secsUntil = (iso) => (iso ? Math.max(0, Math.round((Date.parse(iso) - Date.now()) / 1000)) : 180);
const secsSince = (iso) => (iso ? Math.max(0, Math.round((Date.now() - Date.parse(iso)) / 1000)) : 0);
const cap = (x) => (x ? x[0].toUpperCase() + x.slice(1) : x);

// Backend order states and rider statuses -> the design's stages and phases (guessed; see docs).
const STAGE = {
  new: 'new', pending: 'new', placed: 'new', paid: 'new', awaiting_vendor: 'new', pending_vendor: 'new',
  accepted: 'prep', preparing: 'prep', in_progress: 'prep',
  ready: 'ready', ready_for_pickup: 'ready',
  picked_up: 'done', out_for_delivery: 'done', in_transit: 'done', delivered: 'done', completed: 'done',
  declined: 'declined', rejected: 'declined',
  cancelled: 'cancelled', canceled: 'cancelled', refunded: 'cancelled',
  missed: 'missed', expired: 'missed', timed_out: 'missed',
};
const PHASE = {
  searching: 'finding', finding: 'finding', pending: 'finding', requested: 'finding',
  assigned: 'assigned', accepted: 'assigned', en_route: 'assigned', heading_to_store: 'assigned', to_pickup: 'assigned',
  arrived: 'arrived', at_store: 'arrived', at_pickup: 'arrived',
  picked_up: 'picked', picked: 'picked', in_transit: 'picked', to_dropoff: 'picked',
  delivered: 'delivered', completed: 'delivered',
};

// VendorOrder -> fixture order. Passes through anything already in fixture shape.
export function mapOrder(src) {
  if (!src || Array.isArray(src.items)) return src;
  const stage = STAGE[String(src.state || '').toLowerCase()] || 'new';
  const r = src.rider;
  return {
    id: src.id,
    name: src.customer?.firstName || 'Customer',
    items: (src.lines || []).map((l, i) => ({
      id: l.id || `${src.id}-${i + 1}`,
      n: l.name,
      q: l.qty,
      p: l.qty ? naira({ kobo: l.totalKobo }) / l.qty : 0,
      add: l.addon || '',
      note: '',
    })),
    stage,
    t: secsSince(src.createdAt),
    acceptLeft: secsUntil(src.acceptBy),
    rider: r
      ? {
          phase: PHASE[String(r.status || '').toLowerCase()] || 'assigned',
          eta: r.etaMinutes != null ? r.etaMinutes * 60 : 360,
          name: r.name || '',
          plate: r.plate || '',
          partner: typeof r.partner === 'string' ? r.partner : r.partner?.name || '',
        }
      : null,
  };
}

// The list view has no lines; open/active orders need them, so fetch their detail.
async function withLines(order) {
  if (order?.lines || Array.isArray(order?.items)) return order;
  return http.get(o(order.id)).catch(() => order);
}

const ROLE = { owner: 'Owner', manager: 'Manager', staff: 'Staff' };
const mapStaff = (x) => ({ ...x, role: ROLE[String(x.role || '').toLowerCase()] || cap(x.role) || 'Staff' });

// VendorStore -> fixture store. Fields the spec doesn't have (area, address, pickup, tone,
// documents) keep the app's defaults.
const PREP_MID = { '<15': 10, '15-30': 20, '30-45': 30, '45+': 45 };
function mapStore(st) {
  if (!st) return st;
  const paused = st.paused ?? st.status === 'paused';
  const out = {
    ...st,
    status: paused ? 'closed' : ['open', 'busy', 'closed'].includes(st.status) ? st.status : 'open',
    paused: !!paused,
  };
  if (st.prepTime != null) out.defaultPrep = typeof st.prepTime === 'number' ? st.prepTime : PREP_MID[st.prepTime] ?? 20;
  if (Array.isArray(st.channels)) out.whatsapp = st.channels.includes('whatsapp');
  return out;
}

// Settlements -> money. Unpaid net is the balance (guessed: no balance endpoint).
function mapMoney(r) {
  if (!r || r.balance != null) return r?.money || r;
  const items = list(r);
  const paid = (x) => /paid|sent|settled/i.test(x.status || '');
  return {
    balance: items.filter((x) => !paid(x)).reduce((a, x) => a + naira(x.net), 0),
    payouts: items.filter(paid).map((x) => ({
      ref: x.id,
      date: x.paidAt ? new Date(x.paidAt).toDateString().slice(0, 10) : x.period,
      amt: naira(x.net),
      status: 'Sent',
    })),
  };
}

// Workspace = everything the app renders, assembled from the spec's read endpoints.
async function getWorkspace() {
  const [store, staff, fresh, active, done, money, inbox, support] = await Promise.all([
    http.get('/v1/vendor/store'),
    http.get('/v1/vendor/staff'),
    http.get('/v1/vendor/orders', { query: { tab: 'new' } }),
    http.get('/v1/vendor/orders', { query: { tab: 'active' } }),
    http.get('/v1/vendor/orders', { query: { tab: 'done' } }),
    http.get('/v1/vendor/settlements'),
    vendorApi.getInbox(),
    vendorApi.getSupportThread(),
  ]);
  const open = await Promise.all([...list(fresh), ...list(active)].map(withLines));
  return {
    store: mapStore(store?.store || store),
    staff: list(staff).map(mapStaff),
    orders: [...open, ...list(done)].map(mapOrder),
    money: mapMoney(money),
    stats: store?.stats,
    inbox: list(inbox),
    unread: inbox?.unread ?? 0,
    support: list(support),
  };
}

// Live order events: { type: vendor.order.new | vendor.order.updated, order }.
function stream(onEvent) {
  return http.stream('/v1/vendor/stream', async (type, data) => {
    if (!data || typeof data !== 'object') return;
    const raw = data.order || (data.id ? data : null);
    const order = raw ? mapOrder(await withLines(raw)) : null;
    onEvent({ ...data, type: data.type || type, order });
  });
}

// PATCH /v1/vendor/store takes paused, hours, prepTime and channels only. The design's
// OPEN/BUSY/CLOSED maps to paused; reopen time, default prep minutes, pickup instructions
// and alert tone have no field yet and stay on this device (see docs).
function storePatch(patch) {
  const body = {};
  if (patch.status !== undefined) body.paused = patch.status === 'closed' || !!patch.paused;
  else if (patch.paused !== undefined) body.paused = !!patch.paused;
  for (const k of ['hours', 'prepTime', 'channels']) if (patch[k] !== undefined) body[k] = patch[k];
  return body;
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
  // → { token, refreshToken, expiresAt, user, store, application, staff? }
  async verifyOtp(challengeId, code, vendorId) {
    const r = await http.post('/v1/vendor/auth/otp/verify', { challengeId, code, vendorId });
    const v = r?.vendors?.[0];
    return {
      ...r,
      ...tokenFields(r),
      user: r?.vendorUser ? mapStaff(r.vendorUser) : r?.user,
      store: r?.store ?? (v ? { id: v.id, name: v.name } : null),
      application: r?.application ?? { status: 'approved' },
    };
  },
  selectStaff: (staffId) => http.post('/v1/vendor/auth/staff', { staffId }),
  logout: () => http.post('/v1/vendor/auth/logout'),

  // Orders
  // The spec's accept and ready take no body: the chosen prep time and the packing checks/photo stay local.
  // eslint-disable-next-line no-unused-vars
  acceptOrder: (id, _prepMinutes) => http.post(`${o(id)}/accept`),
  // Whole lines only: a line the vendor is short of by part of its quantity is sent as unavailable.
  // eslint-disable-next-line no-unused-vars
  acceptPartial: (id, unavailableLineIds, _extra) => http.post(`${o(id)}/accept-partial`, { unavailableLineIds }),
  declineOrder: (id, reason, note) => http.post(`${o(id)}/decline`, { reason, ...(note ? { note } : {}) }),
  // eslint-disable-next-line no-unused-vars
  markReady: (id, _checks) => http.post(`${o(id)}/ready`),
  extendPrep: (id, minutes) => http.post(`${o(id)}/extend`, { minutes }),
  handOver: (id, code) => http.post(`${o(id)}/handover`, { code }),
  reportRider: (id, reason) => http.post(`${o(id)}/rider/report`, { reason }),
  approvePrescription: (id, checks) => http.post(`${o(id)}/prescription/approve`, { checks }),
  reportItemIssue: (id, issue) => http.post(`${o(id)}/item-issue`, issue),
  sendOrderMessage: (id, text) => http.post(`${o(id)}/messages`, { text }),

  // Store & staff
  updateStore(patch) {
    const body = storePatch(patch);
    return Object.keys(body).length ? http.patch('/v1/vendor/store', body) : Promise.resolve(null);
  },
  // The spec invites manager|staff only; the design's "Owner" is sent as manager.
  addStaff: async ({ name, phone, role }) => {
    const r = await http.post('/v1/vendor/staff', { name, phone, role: role === 'staff' ? 'staff' : 'manager' });
    return r && mapStaff(r);
  },
  removeStaff: (id) => http.del(`/v1/vendor/staff/${encodeURIComponent(id)}`),

  // Money
  setPayoutSchedule: (schedule) => http.put('/v1/vendor/settlements/schedule', { schedule }),
  disputeDeduction: (orderId) => http.post('/v1/vendor/settlements/disputes', { orderId }),

  // Inbox & support
  getInbox: () => http.get('/v1/vendor/inbox'),
  markInboxRead: () => http.post('/v1/vendor/inbox/read'),
  getSupportThread: () => http.get('/v1/vendor/support/messages'),
  sendSupportMessage: (text) => http.post('/v1/vendor/support/messages', { text }),
}, {
  // No backend endpoint yet: answered by src/mocks/vendor/handlers.js until the backend adds them.
  pending: [
    'selectStaff', // POST /v1/vendor/auth/staff: the login code already identifies the staff member
    'logout', // POST /v1/vendor/auth/logout
    'extendPrep',
    'handOver',
    'reportRider',
    'approvePrescription',
    'reportItemIssue',
    'sendOrderMessage',
    'setPayoutSchedule',
    'disputeDeduction',
    'getInbox',
    'markInboxRead',
    'getSupportThread',
    'sendSupportMessage',
  ],
});

export default vendorApi;
