import { defineApi } from './define';
import { createHttp, tokenFields, ApiError } from '../http';
import { customerSession } from '../auth/session';

// Customer app API. Contract: docs/api/consumer.md
// Requests follow the backend OpenAPI spec (/v1/*). The spec defines no response
// bodies, so responses are mapped here into the shape the app uses; response
// fields are read as in the backend's TypeScript client. Calls listed in
// PENDING have no backend endpoint yet and are answered by src/mocks/consumer.
const http = createHttp(customerSession, { refreshPath: '/v1/auth/refresh' });

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const items = (r) => (Array.isArray(r) ? r : r?.items || []);
// Money is { kobo, formatted }; some fields are plain kobo numbers.
const naira = (m) => (m == null ? 0 : (typeof m === 'number' ? m : m.kobo ?? 0) / 100);
const initialsOf = (name = '') =>
  name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0].toUpperCase())
    .join('');

// The design's address kinds -> the API's (home | office | work | other).
const ADDRESS_KIND = { Home: 'home', Office: 'office', Work: 'work', Family: 'other', Other: 'other' };

// Platform ids are slugs (chowdeck, glovo, heyfood); carts may name them by display name.
let platformList = [];
const platformKey = (p) => {
  const hit = platformList.find((x) => x.id === p || x.name === p);
  return hit ? hit.id : String(p || 'screenshot').toLowerCase();
};

function toUser(u = {}) {
  const [firstName = '', ...rest] = String(u.name || '').trim().split(/\s+/);
  return { id: u.id, firstName, lastName: rest.join(' '), phone: u.phone };
}

// Cart detail (GET /v1/carts/{id}) -> the app's cart row.
function toCart(c, platform) {
  const lines = c.lines || [];
  const store = c.store || {};
  return {
    id: c.id,
    quoteId: c.quote?.id,
    name: store.name || '',
    initials: store.initials || initialsOf(store.name),
    img: store.imageUrl || undefined,
    platform: platformKey(platform ?? c.platform ?? c.platformName),
    cat: store.cuisine || '',
    addr: [store.addressLine, store.distanceKm != null ? store.distanceKm + ' km' : null].filter(Boolean).join(' · '),
    items: lines.map((l) => [l.qty + '×', l.name, l.addon || '', naira(l.totalKobo)]),
    delivery: naira(c.quote?.deliveryFee),
    service: naira(c.quote?.serviceFee),
    theirs: naira(c.quote?.platformTotal),
    orderNo: null,
    ref: null,
    acct: null,
    scenario: 'normal',
    unavailable: lines.map((l, i) => (l.unavailable ? i : -1)).filter((i) => i >= 0),
  };
}
// Placeholder for the screenshot cart until one has been read.
const EMPTY_SHOT = { ...toCart({}, 'screenshot'), platform: 'screenshot' };

// Order states -> the design's 8 tracking steps (0 waiting for store … 7 delivered).
const STEP_OF = [
  [/deliver|complete/, 7],
  [/on_the_way|in_transit|en_route|out_for/, 6],
  [/picked/, 5],
  [/rider|dispatch|assigned/, 4],
  [/prepar|cooking/, 3],
  [/confirm|accept/, 2],
  [/check|review/, 1],
];
function stepOf(o) {
  const cur = (o.steps || []).findIndex((x) => x.status === 'current');
  if (cur >= 0) return Math.min(7, cur);
  if ((o.steps || []).length && o.steps.every((x) => x.status === 'done')) return 7;
  const st = String(o.state || '').toLowerCase();
  return (STEP_OF.find(([re]) => re.test(st)) || [null, 0])[1];
}

// Order (GET /v1/orders, /v1/orders/{id}) -> what the order screens show.
function toOrder(o) {
  const state = String(o.state || '').toLowerCase();
  const cancelled = /cancel/.test(state);
  const declined = cancelled || /declin|reject|fail/.test(state);
  const step = stepOf(o);
  const r = o.rider;
  return {
    key: o.id,
    ref: o.payment?.ref || o.ref || o.id,
    name: o.store?.name || o.title || '',
    initials: o.store?.initials || initialsOf(o.store?.name),
    date:
      o.dateLabel ||
      (o.createdAt ? new Date(o.createdAt).toLocaleDateString('en-GB', { day: 'numeric', month: 'short' }) : ''),
    items: (o.lines || []).map((l) => ({
      qty: l.qty + '×',
      name: l.name,
      addon: l.addon || '',
      priceN: naira(l.totalKobo),
      unavailable: !!l.unavailable,
    })),
    totalN: naira(o.total),
    saveN: naira(o.savings),
    state,
    statusLabel: o.statusLabel || '',
    title: o.title || '',
    sub: o.subtitle || '',
    step,
    declined,
    cancelled,
    delivered: !declined && step === 7,
    done: declined || step === 7,
    // An item became unavailable and the customer has to choose what happens.
    pending: /attention|action_required|needs_customer|item_issue/.test(state),
    stuck: /no_rider|rider_unavailable/.test(state),
    rider: r ? { name: r.name, initials: initialsOf(r.name), vehicle: r.vehicleType || '', plate: r.plate || '', etaMinutes: r.etaMinutes ?? null } : null,
    code: o.deliveryCode ?? o.code ?? null,
    refundN: o.refund ? naira(o.refund.amount) : 0,
    refundStatus: o.refund?.status || 'initiated',
  };
}

// Payment instructions -> what the pay screen shows.
function toPayment(orderId, p = {}) {
  const left = p.expiresAt ? Math.round((new Date(p.expiresAt).getTime() - Date.now()) / 1000) : null;
  return {
    orderNo: orderId,
    ref: p.ref,
    acct: p.accountNumber,
    bankName: p.bankName,
    accountName: p.accountName,
    amount: naira(p.amount),
    secondsLeft: left != null && left > 0 ? left : undefined,
  };
}

// Platforms -> the lookups the screens use (names, descriptions, connect flags).
function withPlatforms(data, list) {
  platformList = list;
  data.platformNames = { ...Object.fromEntries(list.map((p) => [p.id, p.name])), screenshot: 'Screenshot' };
  data.platformDescriptions = Object.fromEntries(list.map((p) => [p.id, p.description || '']));
  data.platforms = list.map((p) => ({ id: p.id, connectEnabled: p.connectEnabled !== false, logoUrl: p.logoUrl }));
}

// Everything the app renders, composed from the spec's read endpoints. Before
// sign-in only GET /v1/app/config is public (/v1/platforms needs a session), so
// a signed-out load gets the empty shape and the app reloads after login.
async function bootstrap() {
  const soft = (p) => p.catch(() => null);
  const config = await soft(http.get('/v1/app/config'));
  const data = {
    coverageAreas: config?.coverageAreas || [],
    carts: { shot: EMPTY_SHOT },
    addresses: {},
    orders: [],
    savedCartIds: [],
    connected: {},
    banners: [],
  };
  withPlatforms(data, []);
  if (!customerSession.get()) return data;
  try {
    return await signedInData(data, soft);
  } catch (e) {
    // The API no longer accepts the stored session (http has cleared it): start signed out.
    if (e.status === 401) return data;
    throw e;
  }
}

async function signedInData(data, soft) {
  const [platforms, me, home, addresses, connections, active, past] = await Promise.all([
    http.get('/v1/platforms'),
    soft(http.get('/v1/me')),
    http.get('/v1/home'),
    http.get('/v1/me/addresses'),
    soft(http.get('/v1/connections')),
    soft(http.get('/v1/orders', { query: { tab: 'active' } })),
    soft(http.get('/v1/orders', { query: { tab: 'past' } })),
  ]);
  withPlatforms(data, items(platforms));
  const homeCarts = home?.carts || [];
  const carts = await Promise.all(
    homeCarts.map((h) => soft(http.get(`/v1/carts/${encodeURIComponent(h.id)}`)).then((c) => c && toCart(c, h.platform))),
  );
  for (const c of carts.filter(Boolean)) data.carts[c.id] = c;
  data.savedCartIds = carts.filter(Boolean).map((c) => c.id);
  const addrs = items(addresses);
  data.addresses = Object.fromEntries(
    addrs.map((a) => [a.id, { label: a.label || a.kind, line: a.line + (a.note ? ' · ' + a.note : '') }]),
  );
  data.defaultAddressId = (addrs.find((a) => a.isDefault) || addrs[0])?.id;
  data.defaultCartId = data.savedCartIds[0] || 'shot';
  const seen = new Set();
  data.orders = [...items(active), ...items(past)]
    .filter((o) => !seen.has(o.id) && seen.add(o.id))
    .map(toOrder);
  data.savingsTotal = me?.savingsTotal != null ? naira(me.savingsTotal) : null;
  data.banners = (home?.banners || []).map((b) => ({ id: b.id, img: b.imageUrl, link: b.link || null }));
  data.connected = Object.fromEntries(items(connections).map((c) => [c.platform, c.status === 'connected']));
  return data;
}

// Screenshot -> quote: start, upload, submit, then poll until it has been read.
// Results: clear (quoted) | review | unreadable | branch | notonwiz.
async function readScreenshot({ file } = {}) {
  if (!file) throw new ApiError('Pick a screenshot first.', { code: 'no_file' });
  const shot = await http.post('/v1/screenshots', { images: [{ contentType: file.type, sizeBytes: file.size }] });
  const slot = shot?.uploads?.[0] || {};
  const url = slot.putUrl ?? slot.uploadUrl ?? slot.url;
  const put = url
    ? await fetch(url, { method: 'PUT', headers: { 'Content-Type': file.type, ...(slot.headers || {}) }, body: file }).catch(
        () => null,
      )
    : null;
  if (!put?.ok) throw new ApiError("Couldn't upload your screenshot. Try again.", { code: 'upload_failed' });
  await http.post(`/v1/screenshots/${encodeURIComponent(shot.id)}/submit`);

  let s = { status: 'reading' };
  for (let i = 0; i < 45 && s.status === 'reading'; i++) {
    await sleep(2000);
    s = await http.get(`/v1/screenshots/${encodeURIComponent(shot.id)}`);
  }
  const storeName = s.store?.name ?? s.storeName ?? null;
  if (s.status === 'quoted' && s.cartId) {
    const cart = toCart(await http.get(`/v1/carts/${encodeURIComponent(s.cartId)}`));
    // Quoted from a nearby branch of the store in the screenshot.
    const branch = s.branch ?? s.differentBranch ?? null;
    return branch
      ? { result: 'branch', cartId: s.cartId, cart, branch: { from: branch.from ?? branch.original ?? '', fromKm: branch.fromKm ?? null } }
      : { result: 'clear', cartId: s.cartId, cart };
  }
  if (s.status === 'unreadable') {
    const reason = String(s.reason || '').toLowerCase();
    if (/not.?on|not.?supported|unsupported/.test(reason)) return { result: 'notonwiz', cartId: null, storeName };
    return { result: 'unreadable', cartId: null };
  }
  // under_review, or still reading after ~90 s: a person finishes it.
  return { result: 'review', cartId: null };
}

// "I've sent the money" only asks the API to check with the provider, so wait
// (up to ~90 s) for the payment to show as paid.
async function confirmPayment({ orderNo }) {
  const path = `/v1/orders/${encodeURIComponent(orderNo)}/payment`;
  await http.post(path + '/sent');
  for (let i = 0; i < 30; i++) {
    const p = await http.get(path);
    if (/^(paid|confirmed|succeeded|success|completed)$/i.test(p?.status || '')) return { status: 'paid' };
    await sleep(3000);
  }
  throw new ApiError("We haven't received your transfer yet. We'll keep checking and let you know.", {
    code: 'payment_pending',
  });
}

// Calls with no backend endpoint yet (answered by src/mocks/consumer/handlers.js).
const PENDING = [
  'checkCoverage',
  'joinWaitlist',
  'issueOptions',
  'respondToIssue',
  'requestTopup',
  'confirmTopup',
  'sendIssueMessage',
  'cancelPaidOrder',
  'reportProblem',
];

export const consumerApi = defineApi(() => import('../../mocks/consumer/handlers.js'), {
  bootstrap,

  // Auth: phone number + one-time code. requestOtp → { challengeId }.
  requestOtp: (phone) => http.post('/v1/auth/otp/request', { phone }),
  verifyOtp: async (challengeId, code) => {
    const res = await http.post('/v1/auth/otp/verify', { challengeId, code });
    return { ...tokenFields(res), user: toUser(res.user), isNew: !!res.isNew };
  },
  logout: (refreshToken, token) =>
    refreshToken ? http.post('/v1/auth/logout', { refreshToken }, { token }) : Promise.resolve(null),

  // Linking a delivery app account. requestPlatformOtp → { challengeId }.
  requestPlatformOtp: (platform, phone) =>
    http.post(`/v1/connections/${encodeURIComponent(platform)}/otp/request`, { phone }),
  connectPlatform: (platform, { challengeId, code }) =>
    http.post(`/v1/connections/${encodeURIComponent(platform)}/otp/verify`, { challengeId, code }),

  // Carts and quotes.
  refreshCarts: () => http.post('/v1/carts/refresh'),
  readScreenshot,
  order: async (orderNo) => toOrder(await http.get(`/v1/orders/${encodeURIComponent(orderNo)}`)),
  cart: async (id) => toCart(await http.get(`/v1/carts/${encodeURIComponent(id)}`)),
  saveCart: (cartId) => http.post(`/v1/carts/${encodeURIComponent(cartId)}/save`),
  // Pending: address coverage → { covered }, and "tell me when" waitlists.
  checkCoverage: (addressLine) => http.post('/v1/coverage/check', { address: addressLine }),
  joinWaitlist: (payload) => http.post('/v1/waitlist', payload),
  // → { id, ... } (the saved address).
  saveAddress: ({ kind, label, line, note }) =>
    http.post('/v1/me/addresses', {
      kind: ADDRESS_KIND[kind] || 'other',
      label,
      line,
      ...(note ? { note } : {}),
    }),

  // Orders and payments. startOrder re-quotes the cart for the delivery address,
  // creates the order, and returns the transfer details.
  startOrder: async ({ cartId, addressId }, idempotencyKey) => {
    const quote = await http.post(`/v1/carts/${encodeURIComponent(cartId)}/quote`, { addressId });
    const res = await http.post(
      '/v1/orders',
      { cartId, quoteId: quote?.id, addressId, method: 'bank_transfer' },
      { idempotencyKey },
    );
    return toPayment(res?.order?.id ?? res?.id, res?.payment);
  },
  retryPayment: async (orderNo) =>
    toPayment(orderNo, await http.post(`/v1/orders/${encodeURIComponent(orderNo)}/payment/retry`, {})),
  confirmPayment,
  cancelOrder: (orderNo) => http.post(`/v1/orders/${encodeURIComponent(orderNo)}/cancel`),
  // → { phone } to call the rider on.
  callRider: (orderNo) => http.post(`/v1/orders/${encodeURIComponent(orderNo)}/rider/call`),
  // Live order / account events. Resolve to a function that closes the stream.
  streamOrder: (orderNo, onEvent) => http.stream(`/v1/orders/${encodeURIComponent(orderNo)}/stream`, onEvent),
  streamMe: (onEvent) => http.stream('/v1/me/stream', onEvent),
  // Pending: item-issue handling after payment (replacement options, the customer's
  // choice, top-up for a dearer swap, chat with the store), cancelling a paid
  // order, and reporting a problem after delivery. Paths are proposals.
  issueOptions: (orderNo) => http.get(`/v1/orders/${orderNo}/issue/options`),
  respondToIssue: (orderNo, choice) => http.post(`/v1/orders/${orderNo}/issue/respond`, choice),
  requestTopup: (orderNo, amount) => http.post(`/v1/orders/${orderNo}/topup`, { amount }),
  confirmTopup: (orderNo, amount) => http.post(`/v1/orders/${orderNo}/topup/confirm`, { amount }),
  sendIssueMessage: (orderNo, text) => http.post(`/v1/orders/${orderNo}/issue/messages`, { text }),
  cancelPaidOrder: (orderNo, reason) => http.post(`/v1/orders/${orderNo}/cancel-paid`, { reason }),
  reportProblem: (orderNo, report) => http.post(`/v1/orders/${orderNo}/reports`, report),

  // Profile settings: { orderUpdates } or { promotions } → PATCH /v1/me { prefs }.
  updatePreferences: ({ orderUpdates, promotions }) =>
    http.patch('/v1/me', {
      prefs: { ...(orderUpdates != null ? { orderUpdates } : {}), ...(promotions != null ? { deals: promotions } : {}) },
    }),
}, { pending: PENDING });

export default consumerApi;
