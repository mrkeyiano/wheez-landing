import { defineApi } from './define';
import { createHttp, ApiError } from '../http';

// Public endpoints used by the marketing website. Contract: docs/api/website.md
// (request bodies follow the backend OpenAPI spec, /v1/public/*).
//
// Applications are gated by an applicant token from POST /v1/public/otp/verify.
// Callers pass it per call as `token`; it's sent as a Bearer token.
const http = createHttp(null);

// Bank names shown in the form -> bank codes, filled in by loadBanks().
const bankCodes = new Map();

async function fetchBanks() {
  const res = await http.get('/v1/public/banks');
  const list = res?.items ?? [];
  bankCodes.clear();
  for (const b of list) bankCodes.set(b.name, b.code);
  return list.map((b) => b.name);
}

// A bank's code, loading the list first when it isn't in memory (e.g. after a
// refresh, when the saved bank name comes back from the draft but the list hasn't).
async function bankCodeFor(name) {
  if (!bankCodes.has(name)) await fetchBanks();
  const code = bankCodes.get(name);
  if (!code) {
    throw new ApiError('Please choose your bank again on the Payouts step.', { status: 422, code: 'bank_not_found' });
  }
  return code;
}

// The token field differs between OTP endpoints; take whichever is present.
// The backend's field name isn't in its spec, so fall back to any *token* string
// (not a refresh token), also one level down, e.g. { data: { applicantToken } }.
const tokenOf = (res) => {
  const known = res?.applicantToken ?? res?.verificationToken ?? res?.token ?? res?.accessToken ?? res?.access_token;
  if (typeof known === 'string' && known) return known;
  const find = (o) =>
    o && typeof o === 'object'
      ? Object.entries(o).find(([k, v]) => /token/i.test(k) && !/refresh/i.test(k) && typeof v === 'string' && v)?.[1]
      : undefined;
  return find(res) ?? find(res?.data) ?? find(res?.applicant) ?? null;
};

// Backend application statuses -> the four states the status page shows.
const STATUS = {
  submitted: 'review',
  pending: 'review',
  review: 'review',
  in_review: 'review',
  under_review: 'review',
  info: 'info',
  info_requested: 'info',
  needs_info: 'info',
  approved: 'approved',
  live: 'approved',
  rejected: 'rejected',
};
const statusOf = (s) => (s ? STATUS[String(s).toLowerCase()] || 'review' : 'none');

// File fields in an application body and the upload purpose for each.
const UPLOAD_PURPOSE = {
  logo: 'logo',
  photos: 'photo',
};

// Uploads, drafts and submits all need the applicant token from phone verification.
// Fail here, with a 401 the form understands, instead of sending a request that can't work.
function requireToken(token) {
  if (!token) {
    throw new ApiError('Please verify your phone number again.', { status: 401, code: 'no_token' });
  }
}

// A saved draft comes back as { step, data }, possibly wrapped in `draft`.
const draftOf = (res) => {
  const d = res?.draft ?? res;
  return { step: d?.step ?? 0, data: d?.data ?? null };
};

const isFile = (v) => typeof File !== 'undefined' && v instanceof File;

// Presigned upload: ask for a slot, PUT the file to it, return { key, name }.
async function uploadFile(file, purpose, token) {
  requireToken(token);
  const slot = await http.post(
    '/v1/public/uploads',
    { purpose, contentType: file.type, sizeBytes: file.size },
    { token },
  );
  const url = slot?.putUrl ?? slot?.uploadUrl ?? slot?.url;
  const res = url
    ? await fetch(url, {
        method: 'PUT',
        headers: { 'Content-Type': file.type, ...(slot.headers || {}) },
        body: file,
      }).catch(() => null)
    : null;
  if (!res?.ok) {
    throw new ApiError(`Couldn't upload ${file.name}. Try again.`, { status: res?.status ?? 0, code: 'upload_failed' });
  }
  return { key: slot.key ?? slot.uploadKey, name: file.name };
}

// Uploads every File in an application body and swaps in { key, name }.
async function withUploads(value, token, purpose) {
  if (isFile(value)) return uploadFile(value, purpose, token);
  if (Array.isArray(value)) return Promise.all(value.map((x) => withUploads(x, token, purpose)));
  if (value && typeof value === 'object') {
    const entries = await Promise.all(
      Object.entries(value).map(async ([k, x]) => [k, await withUploads(x, token, UPLOAD_PURPOSE[k] ?? purpose)]),
    );
    return Object.fromEntries(entries);
  }
  return value;
}

// Drafts are saved as JSON, so picked files are left out (they're re-picked on resume).
const withoutFiles = (data) =>
  JSON.parse(JSON.stringify(data, (_, v) => (isFile(v) ? undefined : Array.isArray(v) ? v.filter((x) => !isFile(x)) : v)));

// The API requires lat/lng. They come from the picked address suggestion; when
// the vendor typed the address without picking one, geocode it here.
async function withCoords(location) {
  if (location.lat != null && location.lng != null) return location;
  const res = await http.get('/v1/public/places/autocomplete', {
    query: { q: `${location.address}, ${location.area}` },
  });
  const hit = (res?.items ?? (Array.isArray(res) ? res : [])).find((p) => p && p.lat != null && p.lng != null);
  if (!hit) {
    throw new ApiError("We couldn't find that address on the map. Check the address and try again.", {
      status: 422,
      code: 'address_not_found',
    });
  }
  return { ...location, lat: hit.lat, lng: hit.lng };
}


// ───────── Vendor capture: every field optional, saved in pieces to ONE vendor record ─────────
const MAX_UPLOAD = 10 * 1024 * 1024;
const uploadedFiles = new WeakMap(); // File -> { key, name, token }: uploaded once per capture session, however often the form saves

// Shrink big photos to ~1600px (JPEG) before upload. HEIC and anything the browser can't decode go up as-is.
async function compressImage(file) {
  if (!/^image\/(jpe?g|png|webp)$/.test(file.type) || typeof createImageBitmap === 'undefined') return file;
  try {
    const bmp = await createImageBitmap(file);
    const scale = Math.min(1, 1600 / Math.max(bmp.width, bmp.height));
    if (scale === 1 && file.size < 1.5 * 1024 * 1024) return file;
    const canvas = document.createElement('canvas');
    canvas.width = Math.round(bmp.width * scale);
    canvas.height = Math.round(bmp.height * scale);
    canvas.getContext('2d').drawImage(bmp, 0, 0, canvas.width, canvas.height);
    const blob = await new Promise((res) => canvas.toBlob(res, 'image/jpeg', 0.82));
    return blob && blob.size < file.size ? new File([blob], file.name.replace(/\.\w+$/, '') + '.jpg', { type: 'image/jpeg' }) : file;
  } catch (e) {
    return file;
  }
}

async function uploadCaptureFile(file, purpose, token) {
  const cached = uploadedFiles.get(file);
  if (cached && cached.token === token) return { key: cached.key, name: cached.name };
  const small = await compressImage(file);
  if (small.size > MAX_UPLOAD) {
    throw new ApiError(`${file.name} is too large. Max 10MB.`, { status: 422, code: 'file_too_large' });
  }
  const slot = await http.post(
    '/v1/public/vendor-capture/uploads',
    { purpose, contentType: small.type, sizeBytes: small.size },
    { token },
  );
  const res = await fetch(slot.putUrl, { method: 'PUT', headers: { 'Content-Type': small.type, ...(slot.headers || {}) }, body: small }).catch(() => null);
  if (!res?.ok) throw new ApiError(`Couldn't upload ${file.name}. Try again.`, { status: res?.status ?? 0, code: 'upload_failed' });
  const out = { key: slot.key, name: file.name };
  uploadedFiles.set(file, { ...out, token });
  return out;
}

async function captureUploads(value, token, purpose) {
  if (isFile(value)) return uploadCaptureFile(value, purpose, token);
  if (Array.isArray(value)) return Promise.all(value.map((x) => captureUploads(x, token, purpose)));
  if (value && typeof value === 'object') {
    const entries = await Promise.all(
      Object.entries(value).map(async ([k, x]) => [k, await captureUploads(x, token, UPLOAD_PURPOSE[k] ?? purpose)]),
    );
    return Object.fromEntries(entries);
  }
  return value;
}


// ───────── Vendor completion link (/vendor/complete/{token}) ─────────
async function uploadCompletionFile(file, purpose, token) {
  const cached = uploadedFiles.get(file);
  if (cached) return cached;
  const small = await compressImage(file);
  if (small.size > MAX_UPLOAD) throw new ApiError(`${file.name} is too large. Max 10MB.`, { status: 422, code: 'file_too_large' });
  const slot = await http.post('/v1/public/vendor-complete/uploads', { purpose, contentType: small.type, sizeBytes: small.size }, { token });
  const res = await fetch(slot.putUrl, { method: 'PUT', headers: { 'Content-Type': small.type, ...(slot.headers || {}) }, body: small }).catch(() => null);
  if (!res?.ok) throw new ApiError(`Couldn't upload ${file.name}. Try again.`, { status: res?.status ?? 0, code: 'upload_failed' });
  const out = { key: slot.key, name: file.name };
  uploadedFiles.set(file, out);
  return out;
}

async function submitApplication(kind, { data, consents }, token) {
  requireToken(token);
  const withPlace = data.location ? { ...data, location: await withCoords(data.location) } : data;
  const bankCode = await bankCodeFor(data.payouts.bankName);
  const body = await withUploads(withPlace, token);
  body.payouts = { ...body.payouts, bankCode };
  const res = await http.post(`/v1/public/applications/${kind}`, { data: body, consents }, { token });
  return { applicationId: res?.applicationId ?? res?.id, status: 'review' };
}

// site-config keys -> the labels the site shows (savings calculator chips, FAQ tabs).
const SAVINGS_LABELS = { food: 'Food', groceries: 'Groceries', pharmacy: 'Pharmacy', mix: 'A bit of everything' };
const FAQ_LABELS = { customers: 'Customers', vendors: 'Vendors', riders: 'Riders' };
const byLabel = (obj, labels) =>
  Object.fromEntries(Object.entries(obj || {}).map(([k, v]) => [labels[k] ?? k, v]));

export const websiteApi = defineApi(() => import('../../mocks/website/handlers.js'), {
  // Site content: areas, savings rates, FAQ.
  bootstrap: async () => {
    const site = await http.get('/v1/public/site-config');
    return {
      ...site,
      areas: (site?.areas ?? []).map((a) => a?.name ?? a),
      savingsRates: byLabel(site?.savingsRates, SAVINGS_LABELS),
      // The FAQ page has these three tabs; a missing one shows the empty state.
      faq: Object.fromEntries(
        Object.entries({ Customers: [], Vendors: [], Riders: [], ...byLabel(site?.faq, FAQ_LABELS) }).map(([tab, list]) => [
          tab,
          (list || []).map((x) => (Array.isArray(x) ? { q: x[0], a: x[1] } : x)),
        ]),
      ),
    };
  },

  // Address suggestions for the store location: [{ label, lat, lng }].
  placeSuggestions: async (q) => (await http.get('/v1/public/places/autocomplete', { query: { q } }))?.items ?? [],

  // Bank names for the payout steps; keeps name -> code for resolve and submit.
  loadBanks: fetchBanks,

  // Phone verification for applications → { challengeId }, then the applicant token.
  requestPhoneOtp: ({ phone, purpose = 'vendor_application' }) =>
    http.post('/v1/public/otp/request', { phone, purpose }),
  verifyPhoneOtp: async ({ challengeId, code }) => {
    const res = await http.post('/v1/public/otp/verify', { challengeId, code });
    const verificationToken = tokenOf(res);
    if (!verificationToken) {
      console.warn('otp/verify returned no applicant token. Response:', res);
      throw new ApiError("Your number was verified, but we couldn't start your session. Please try again.", {
        code: 'no_token',
      });
    }
    return { verified: true, verificationToken };
  },

  // Bank account name lookup (NUBAN).
  resolveBankAccount: async ({ bank, accountNumber }) =>
    http.post('/v1/public/banks/resolve', { bankCode: await bankCodeFor(bank), accountNumber }),

  // Save whatever has been filled in so far. Opens a capture session on first use; later calls
  // PATCH the same vendor record. Nothing is required, but a completely empty save is refused.
  saveVendorCapture: async ({ data, step, token, source }) => {
    const attempt = async (existing) => {
      const captureToken =
        existing || (await http.post('/v1/public/vendor-capture/start', { source: source || 'WEBSITE' })).captureToken;
      const body = await captureUploads(data, captureToken);
      // A bank code is only needed for payouts later; if the bank list is unavailable, save the rest anyway.
      if (body.payouts?.bankName) body.payouts.bankCode = await bankCodeFor(body.payouts.bankName).catch(() => undefined);
      const res = await http.patch('/v1/public/vendor-capture', { data: body, step, submit: true }, { token: captureToken });
      return { captureToken, applicationId: res?.applicationId, completeness: res?.completeness, message: res?.message };
    };
    try {
      return await attempt(token);
    } catch (e) {
      // The saved session no longer exists on the server (expired, or made against another server):
      // start a fresh one and save again, so a stale browser draft can never block a vendor.
      if (token && e?.status === 401) return attempt(null);
      throw e;
    }
  },

  submitVendorApplication: (payload, { token } = {}) => submitApplication('vendor', payload, token),
  submitRiderApplication: (payload, { token } = {}) => submitApplication('rider', payload, token),

  // Autosaved application draft (needs the applicant token).
  saveVendorDraft: ({ step, data, token }) =>
    http.put('/v1/public/applications/vendor/draft', { step, data: withoutFiles(data) }, { token }),
  // Load the draft saved against the applicant token -> { step, data }.
  loadVendorDraft: ({ token }) => http.get('/v1/public/applications/vendor/draft', { token }).then(draftOf),
  // Email/SMS a resume link (`to` is an email or phone) for an in-progress application.
  sendResumeLink: ({ to, step, data }) =>
    http.post('/v1/public/applications/vendor/save-for-later', { contact: to, step, data: withoutFiles(data) }),
  // Open a saved-for-later draft from its resume link token -> { step, data }.
  loadVendorResume: ({ resumeToken }) =>
    http.get(`/v1/public/applications/vendor/resume/${encodeURIComponent(resumeToken)}`).then(draftOf),
  loadRiderResume: ({ resumeToken }) =>
    http.get(`/v1/public/applications/rider/resume/${encodeURIComponent(resumeToken)}`).then(draftOf),

  // Application status: look up by application ID or phone, confirmed with an OTP.
  requestStatusOtp: ({ query }) => http.post('/v1/public/applications/lookup', { idOrPhone: query }),
  verifyStatusOtp: async ({ challengeId, code }) => {
    const res = await http.post('/v1/public/applications/lookup/verify', { challengeId, code });
    return { status: statusOf(res?.status), applicationId: res?.applicationId ?? res?.id, statusToken: tokenOf(res) };
  },
  reuploadDocument: async ({ applicationId, token, kind, file }) => {
    const { key } = await uploadFile(file, kind, token);
    const res = await http.post(
      `/v1/public/applications/${encodeURIComponent(applicationId)}/documents`,
      { kind, uploadKey: key },
      { token },
    );
    return { status: res?.status ? statusOf(res.status) : 'review' };
  },

  sendContactMessage: ({ iAm, name, contact, message }) => http.post('/v1/public/contact', { iAm, name, contact, message }),
  // The API only accepts an opt-in (marketingConsent must be true).
  subscribeNewsletter: ({ name, email }) =>
    http.post('/v1/public/subscribe', { name, email, marketingConsent: true }),
});

export default websiteApi;
