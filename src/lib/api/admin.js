import { defineApi } from './define';
import { createHttp, ApiError, tokenFields } from '../http';
import { adminSession } from '../auth/session';

// Operations dashboard API. Contract: docs/api/admin.md
// Paths and request bodies follow the backend spec (/v1/admin/*). The spec has no
// response bodies; the record shapes the dashboard reads are listed in the contract.
// The backend has no admin refresh or logout endpoint, so the session ends at expiry.
// Calls in PENDING have no backend endpoint yet and are answered by
// src/mocks/admin/handlers.js until they do.
const http = createHttp(adminSession);
const B = '/v1/admin';
const enc = encodeURIComponent;
const list = (r) => (Array.isArray(r) ? r : r?.items || []);
// Reads that the dashboard can render without (empty) must not block loading it.
const soft = (p, fallback) => p.catch((e) => (e?.status === 401 ? Promise.reject(e) : fallback));

const PENDING = [
  'applyIssueFallback',
  'settleDispute',
  'reopenStore',
  'renewStoreDocument',
  'remindStoreDocument',
  'retryStorePayout',
  'resendApplicationLogin',
  'reconnectPartner',
  'testWebhook',
  'rotateKeys',
];

// ---- value maps (dashboard labels -> API enums) ----
const REVIEW_REJECT = {
  'Prices unreadable': 'prices_unreadable',
  'Not a cart screenshot': 'not_a_cart',
  'Duplicate submission': 'duplicate',
  'Store not supported': 'store_not_supported',
  'Suspected tampering': 'suspected_tampering',
};
const TEAM_ROLES = {
  Admin: 'admin',
  Reviewer: 'reviewer',
  'Pharmacist reviewer': 'pharmacist_reviewer',
  Support: 'support',
};
// API role -> the label the dashboard shows and checks.
const ROLE_LABELS = Object.fromEntries(Object.entries(TEAM_ROLES).map(([label, v]) => [v, label]));
const roleLabel = (r) => ROLE_LABELS[r] || r;
const CATEGORIES = { Food: 'food', Groceries: 'groceries', Pharmacy: 'pharmacy', More: 'more' };
const BANNER_TARGETS = { method: 'add_cart' }; // other targets match the API values
const kobo = (naira) => Math.round(Number(naira) * 100);
// Template keys: the dashboard names templates by title ("Quote ready" -> quote_ready).
const templateKey = (name) =>
  String(name)
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '_')
    .replace(/^_|_$/g, '');

// ---- settings: one dashboard object, six versioned sections on the API ----
const SETTINGS_SECTIONS = {
  pricing: ['discType', 'discount', 'fixed', 'catDisc', 'serviceFee', 'deliveryRule'],
  review: ['autoApprove', 'reviewAlert', 'alwaysPharmacy', 'alwaysAbove'],
  pharmacy: ['rxList', 'rxRule', 'pharmReviewer'],
  dispatch: ['weight', 'radius', 'retry', 'fallback', 'largeCar', 'largeAbove'],
  'store-rules': ['autoDecline', 'autoPause', 'busyExtra', 'issueWindow', 'disputeWindow', 'commission', 'partial'],
  app: ['provider'],
};
// Shape of the settings form when a section comes back empty (no values configured yet).
const SETTINGS_SHAPE = {
  discType: 'percent',
  discount: 0,
  fixed: 0,
  catDisc: { Food: 0, Groceries: 0, Pharmacy: 0, More: 0 },
  serviceFee: 0,
  deliveryRule: 'pass',
  autoApprove: 100,
  reviewAlert: 0,
  alwaysPharmacy: true,
  alwaysAbove: 0,
  rxList: '',
  rxRule: 'photo',
  pharmReviewer: true,
  weight: 50,
  radius: 0,
  retry: 0,
  fallback: [],
  largeCar: false,
  largeAbove: 0,
  autoDecline: 0,
  autoPause: 0,
  busyExtra: 0,
  issueWindow: 0,
  disputeWindow: 0,
  commission: 0,
  partial: { Food: false, Groceries: false, Pharmacy: false, More: false },
  provider: 'novapay',
};
// Last saved value + version (ETag) per section, for If-Match and change detection.
const saved = {};
const pick = (o, keys) => Object.fromEntries(keys.filter((k) => k in o).map((k) => [k, o[k]]));

async function loadSettings() {
  const out = {};
  await Promise.all(
    Object.keys(SETTINGS_SECTIONS).map(async (section) => {
      const { data, etag } = await http.get(`${B}/settings/${section}`, { withEtag: true });
      const value = data?.value ?? data?.settings ?? data ?? {};
      saved[section] = {
        json: JSON.stringify(pick(value, SETTINGS_SECTIONS[section])),
        version: etag ?? data?.version,
      };
      Object.assign(out, value);
    }),
  );
  return out;
}

async function saveSettings({ settings }) {
  for (const [section, keys] of Object.entries(SETTINGS_SECTIONS)) {
    const body = pick(settings, keys);
    const json = JSON.stringify(body);
    if (saved[section]?.json === json) continue;
    const ifMatch = saved[section]?.version != null ? String(saved[section].version) : undefined;
    const { data, etag } = await http.put(`${B}/settings/${section}`, body, { ifMatch, withEtag: true });
    saved[section] = { json, version: etag ?? data?.version ?? saved[section]?.version };
  }
  return { ok: true };
}

// ---- banners: the image is a JPEG data URL cropped to 1080×540 by the dashboard ----
async function uploadBannerImage(dataUrl) {
  const blob = await (await fetch(dataUrl)).blob();
  const slot = await http.post(`${B}/uploads`, { purpose: 'banner', contentType: blob.type, sizeBytes: blob.size });
  const url = slot?.putUrl ?? slot?.uploadUrl ?? slot?.url;
  const res = url
    ? await fetch(url, {
        method: 'PUT',
        headers: { 'Content-Type': blob.type, ...(slot.headers || {}) },
        body: blob,
      }).catch(() => null)
    : null;
  if (!res?.ok) throw new ApiError("Couldn't upload the banner image. Try again.", { status: res?.status ?? 0 });
  return slot.key ?? slot.uploadKey;
}

function bannerFields({ name, linkType, target, url, active }) {
  return {
    ...(name !== undefined ? { name } : {}),
    ...(linkType !== undefined ? { linkType } : {}),
    ...(target !== undefined && linkType !== 'url' ? { target: BANNER_TARGETS[target] || target } : {}),
    ...(linkType === 'url' && url ? { url } : {}),
    ...(active !== undefined ? { active } : {}),
  };
}

// ---- dashboard load ----
// Lists the dashboard re-reads after actions and live events.
async function records() {
  const [orders, review, refunds, notifications] = await Promise.all([
    http.get(`${B}/orders`, { query: { range: '30d' } }),
    http.get(`${B}/review`),
    http.get(`${B}/refunds`),
    http.get(`${B}/notifications`),
  ]);
  return { orders: list(orders), review: list(review), refunds: list(refunds), notifications: list(notifications) };
}

async function bootstrap() {
  const [platforms, partners, stores, customers, templates, banners, team, applications, recs, settings] =
    await Promise.all([
      http.get(`${B}/platforms`),
      http.get(`${B}/partners`),
      http.get(`${B}/stores`),
      http.get(`${B}/customers`),
      http.get(`${B}/templates`),
      http.get(`${B}/banners`),
      http.get(`${B}/team`),
      http.get(`${B}/applications`),
      records(),
      loadSettings(),
    ]);
  const byId = (r) =>
    Array.isArray(r) || r?.items ? Object.fromEntries(list(r).map((x) => [x.key ?? x.id, x])) : r || {};
  const partnerList = list(partners);
  return {
    catalog: {
      stores: list(stores),
      customers: list(customers),
      partners: partnerList,
      menus: stores?.menus ?? {},
    },
    config: {
      platforms: byId(platforms),
      partnerStatus: partners?.status ?? Object.fromEntries(partnerList.map((p) => [p.id, p])),
      settings: { ...SETTINGS_SHAPE, nextBn: 1, ...settings },
      templates:
        Array.isArray(templates) || templates?.items
          ? Object.fromEntries(list(templates).map((t) => [t.name ?? t.title ?? t.key, t.body]))
          : templates || {},
      banners: list(banners),
      team: list(team).map((m) => ({ ...m, role: roleLabel(m.role) })),
    },
    records: recs,
    applications: list(applications),
  };
}

export const adminApi = defineApi(
  () => import('../../mocks/admin/handlers.js'),
  {
    // Auth: emailed sign-in link, then (if enrolled) an authenticator code.
    requestMagicLink: ({ email }) => http.post(`${B}/auth/magic-link`, { email }),
    verifyMagicLink: async ({ token, totp }) => {
      const res = await http.post(`${B}/auth/verify`, totp ? { token, totp } : { token });
      if (res?.totpRequired && !res?.accessToken) return { totpRequired: true };
      const { token: access, expiresAt } = tokenFields(res);
      const session = await http.get(`${B}/session`, { token: access });
      return {
        token: access,
        expiresAt,
        user: { ...session?.user, role: roleLabel(session?.role), permissions: session?.permissions },
      };
    },
    // No logout endpoint: the session is cleared locally.
    logout: () => Promise.resolve({ ok: true }),
    me: () => http.get(`${B}/session`),

    bootstrap,
    records,
    // Live events for the dashboard. Returns a function that closes the stream.
    stream: (onEvent) => http.stream(`${B}/stream`, onEvent),

    // Orders
    cancelOrder: ({ orderId }) => http.post(`${B}/orders/${enc(orderId)}/cancel`, {}),
    addOrderNote: ({ orderId, text }) => http.post(`${B}/orders/${enc(orderId)}/notes`, { text }),
    renotifyStore: ({ orderId }) => http.post(`${B}/orders/${enc(orderId)}/renotify`),
    // Not in the backend yet.
    applyIssueFallback: ({ orderId, issueId }) =>
      http.post(`${B}/orders/${enc(orderId)}/issues/${enc(issueId)}/apply-fallback`),
    // amount is in naira. The dashboard's refund dialog has no reason field.
    createRefund: ({ orderId, amount, type, reason }) => {
      const mode = type === 'Full' ? 'full' : 'partial';
      return http.post(`${B}/orders/${enc(orderId)}/refunds`, {
        mode,
        ...(mode === 'partial' ? { amountKobo: kobo(amount) } : {}),
        reason: reason || (mode === 'full' ? 'Full refund issued by ops' : 'Partial refund issued by ops'),
      });
    },
    approveRefund: ({ refundId }) => http.post(`${B}/refunds/${enc(refundId)}/approve`),
    rejectRefund: ({ refundId, reason }) => http.post(`${B}/refunds/${enc(refundId)}/reject`, { reason }),
    markRefundPaid: ({ refundId, reference }) => http.post(`${B}/refunds/${enc(refundId)}/mark-paid`, { reference }),

    // Dispatch: scored rider quotes for an order, then retry or book one.
    dispatchQuotes: async ({ orderId, refresh }) =>
      list(await http.get(`${B}/dispatch/${enc(orderId)}`, { query: { refresh: refresh ? 'true' : undefined } })),
    retryDispatch: ({ orderId }) => http.post(`${B}/dispatch/${enc(orderId)}/retry`),
    assignRider: ({ orderId, quoteKey }) =>
      http.post(`${B}/dispatch/${enc(orderId)}/book`, quoteKey ? { quoteKey } : {}),

    // Cart review
    approveReview: ({ reviewId }) => http.post(`${B}/review/${enc(reviewId)}/approve`),
    rejectReview: ({ reviewId, reason }) =>
      http.post(`${B}/review/${enc(reviewId)}/reject`, { reason: REVIEW_REJECT[reason] || 'prices_unreadable' }),
    requestReupload: ({ reviewId, message }) =>
      http.post(`${B}/review/${enc(reviewId)}/request-reupload`, {
        message:
          String(message || '').trim().length >= 5
            ? message.trim()
            : 'Please upload a clearer screenshot of your cart.',
      }),
    requestPrescription: ({ reviewId }) => http.post(`${B}/review/${enc(reviewId)}/rx/request`),
    verifyPrescription: ({ reviewId, verified }) =>
      http.post(`${B}/review/${enc(reviewId)}/rx/verify`, { verified: !!verified }),

    // Disputes: not in the backend yet.
    settleDispute: ({ disputeId, outcome }) => http.post(`${B}/disputes/${enc(disputeId)}/settle`, { outcome }),

    // Stores
    setStorePaused: ({ storeId, paused }) =>
      paused ? http.post(`${B}/stores/${enc(storeId)}/pause`, {}) : http.post(`${B}/stores/${enc(storeId)}/resume`),
    // Not in the backend yet.
    reopenStore: ({ storeId }) => http.post(`${B}/stores/${enc(storeId)}/reopen`),
    renewStoreDocument: ({ storeId, document, expires }) =>
      http.post(`${B}/stores/${enc(storeId)}/documents/renew`, { document, expires }),
    remindStoreDocument: ({ storeId, document }) =>
      http.post(`${B}/stores/${enc(storeId)}/documents/remind`, { document }),
    retryStorePayout: ({ storeId }) => http.post(`${B}/stores/${enc(storeId)}/payouts/retry`),

    // Vendor applications (submitted on the website)
    approveApplication: ({ id, commissionPct }) =>
      http.post(`${B}/applications/${enc(id)}/approve`, commissionPct == null ? {} : { commissionPct }),
    requestApplicationInfo: ({ id, items, message }) =>
      http.post(`${B}/applications/${enc(id)}/request-info`, { items, message }),
    rejectApplication: ({ id, reason }) => http.post(`${B}/applications/${enc(id)}/reject`, { reason }),
    // Not in the backend yet.
    resendApplicationLogin: ({ id }) => http.post(`${B}/applications/${enc(id)}/resend-login`),

    // Vendor onboarding: every field optional, completed later by an admin or via the vendor's link.
    vendorOnbList: ({ incomplete, incompleteOver30d, sort, dir } = {}) =>
      http.get(`${B}/vendor-applications`, { query: { incomplete: incomplete ? 'true' : undefined, incompleteOver30d: incompleteOver30d ? 'true' : undefined, sort, dir } }).then(list),
    vendorOnbGet: ({ id }) => http.get(`${B}/vendor-applications/${enc(id)}`),
    vendorOnbActivity: ({ id }) => http.get(`${B}/vendor-applications/${enc(id)}/activity`).then(list),
    vendorOnbCreate: ({ data }) => http.post(`${B}/vendor-applications`, { data }),
    // PATCH: only the fields in `data` change; an explicit null clears that one field.
    vendorOnbSave: async ({ id, data, files = {}, existing = {} }) => {
      const body = JSON.parse(JSON.stringify(data));
      for (const [path, entry] of Object.entries(files)) {
        const [group, field] = path.split('.');
        const purpose = field === 'photos' ? 'photo' : field;
        const list2 = Array.isArray(entry) ? entry : [entry];
        const done = [];
        for (const f of list2) {
          const slot = await http.post(`${B}/vendor-applications/${enc(id)}/uploads`, { purpose, contentType: f.type, sizeBytes: f.size });
          const put = await fetch(slot.putUrl, { method: 'PUT', headers: { 'Content-Type': f.type, ...(slot.headers || {}) }, body: f }).catch(() => null);
          if (!put?.ok) throw new ApiError(`Couldn't upload ${f.name}. Try again.`, { status: put?.status ?? 0, code: 'upload_failed' });
          done.push({ key: slot.key, name: f.name });
        }
        body[group] = { ...(body[group] || {}), [field]: Array.isArray(entry) ? [...(existing[path] || []), ...done] : done[0] };
      }
      return http.patch(`${B}/vendor-applications/${enc(id)}`, { data: body });
    },
    vendorOnbLink: ({ id }) => http.get(`${B}/vendor-applications/${enc(id)}/completion-link`),
    vendorOnbMakeLink: ({ id }) => http.post(`${B}/vendor-applications/${enc(id)}/completion-link`, {}),
    vendorOnbRevokeLink: ({ id }) => http.del(`${B}/vendor-applications/${enc(id)}/completion-link`),

    // Customers
    setCustomerBlocked: ({ customerId, blocked }) =>
      blocked
        ? http.post(`${B}/customers/${enc(customerId)}/block`, {})
        : http.post(`${B}/customers/${enc(customerId)}/unblock`),

    // Platforms & courier partners. Dashboard platform fields -> API fields.
    updatePlatform: ({ key, connect, shots, visible, discount, cats }) =>
      http.patch(`${B}/platforms/${enc(key)}`, {
        ...(connect !== undefined ? { connectEnabled: connect } : {}),
        ...(shots !== undefined ? { screenshotsEnabled: shots } : {}),
        ...(visible !== undefined ? { visible } : {}),
        ...(discount !== undefined ? { discountPct: discount } : {}),
        ...(cats !== undefined
          ? {
              categories: Object.keys(cats)
                .filter((c) => cats[c])
                .map((c) => CATEGORIES[c]),
            }
          : {}),
      }),
    addPlatform: ({ name }) => http.post(`${B}/platforms`, { name }),
    setPartnerEnabled: ({ partnerId, enabled }) => http.patch(`${B}/partners/${enc(partnerId)}`, { enabled }),
    // Not in the backend yet (POST /partners/{id}/healthcheck only probes).
    reconnectPartner: ({ partnerId }) => http.post(`${B}/partners/${enc(partnerId)}/reconnect`),

    // Notifications. The dashboard's notification log is built locally, so rows
    // without a server id can't be resent.
    resendNotification: ({ id }) =>
      id
        ? http.post(`${B}/notifications/${enc(id)}/resend`)
        : Promise.reject(new ApiError("This notification can't be resent.", { code: 'no_id' })),
    saveTemplate: ({ name, body }) => http.put(`${B}/templates/${enc(templateKey(name))}`, { body }),

    // App banners
    createBanner: async ({ img, ...b }) =>
      http.post(`${B}/banners`, {
        name: b.name,
        imageKey: await uploadBannerImage(img),
        width: 1080,
        height: 540,
        ...bannerFields({ ...b, active: b.active ?? true }),
      }),
    updateBanner: async ({ id, img, ...patch }) =>
      http.patch(`${B}/banners/${enc(id)}`, {
        ...bannerFields(patch),
        ...(img && img.startsWith('data:') ? { imageKey: await uploadBannerImage(img) } : {}),
      }),
    deleteBanner: ({ id }) => http.del(`${B}/banners/${enc(id)}`),
    reorderBanners: ({ ids }) => http.post(`${B}/banners/reorder`, { ids }),

    // Settings & team
    saveSettings,
    inviteTeamMember: ({ name, email, role }) =>
      http.post(`${B}/team/invite`, { name, email, role: TEAM_ROLES[role] || 'support' }),
    // Not in the backend yet (POST /integrations/{capability}/{provider}/test probes a provider).
    testWebhook: ({ provider }) => http.post(`${B}/integrations/${enc(provider)}/test-webhook`),
    rotateKeys: ({ provider }) => http.post(`${B}/integrations/${enc(provider)}/rotate-keys`),
  },
  { pending: PENDING },
);

export default adminApi;
