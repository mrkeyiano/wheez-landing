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

// The token field differs between OTP endpoints; take whichever is present.
const tokenOf = (res) => res?.applicantToken ?? res?.token ?? res?.accessToken ?? null;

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
  cacFile: 'cac',
  idFile: 'id',
  pcnFile: 'pcn',
  healthFile: 'health',
  licence: 'licence',
  vehiclePapers: 'vehicle_papers',
  selfie: 'selfie',
};

const isFile = (v) => typeof File !== 'undefined' && v instanceof File;

// Presigned upload: ask for a slot, PUT the file to it, return { key, name }.
async function uploadFile(file, purpose, token) {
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

async function submitApplication(kind, { data, consents }, token) {
  const withPlace = data.location ? { ...data, location: await withCoords(data.location) } : data;
  const body = await withUploads(withPlace, token);
  body.payouts = { ...body.payouts, bankCode: bankCodes.get(body.payouts.bankName) };
  const res = await http.post(`/v1/public/applications/${kind}`, { data: body, consents }, { token });
  return { applicationId: res?.applicationId ?? res?.id, status: 'review' };
}

// site-config keys -> the labels the site shows (savings calculator chips, FAQ tabs).
const SAVINGS_LABELS = { food: 'Food', groceries: 'Groceries', pharmacy: 'Pharmacy', mix: 'A bit of everything' };
const FAQ_LABELS = { customers: 'Customers', vendors: 'Vendors', riders: 'Riders' };
const byLabel = (obj, labels) =>
  Object.fromEntries(Object.entries(obj || {}).map(([k, v]) => [labels[k] ?? k, v]));

// Calls the backend has no endpoint for yet; these are answered by
// src/mocks/website/handlers.js until it does (see docs/api/website.md).
const pending = ['sendResumeLink', 'subscribeNewsletter'];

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
  loadBanks: async () => {
    const res = await http.get('/v1/public/banks');
    const list = res?.items ?? [];
    bankCodes.clear();
    for (const b of list) bankCodes.set(b.name, b.code);
    return list.map((b) => b.name);
  },

  // Phone verification for applications → { challengeId }, then the applicant token.
  requestPhoneOtp: ({ phone, purpose = 'vendor_application' }) =>
    http.post('/v1/public/otp/request', { phone, purpose }),
  verifyPhoneOtp: async ({ challengeId, code }) => {
    const res = await http.post('/v1/public/otp/verify', { challengeId, code });
    return { verified: true, verificationToken: tokenOf(res) };
  },

  // Bank account name lookup (NUBAN).
  resolveBankAccount: ({ bank, accountNumber }) =>
    http.post('/v1/public/banks/resolve', { bankCode: bankCodes.get(bank), accountNumber }),

  submitVendorApplication: (payload, { token } = {}) => submitApplication('vendor', payload, token),
  submitRiderApplication: (payload, { token } = {}) => submitApplication('rider', payload, token),

  // Autosaved application draft (needs the applicant token).
  saveVendorDraft: ({ step, data, token }) =>
    http.put('/v1/public/applications/vendor/draft', { step, data: withoutFiles(data) }, { token }),
  // Pending: the backend has no resume-link endpoint yet.
  sendResumeLink: ({ to, step, data }) =>
    http.post('/v1/public/applications/vendor/resume-link', { to, step, data: withoutFiles(data) }),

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
  // Pending: the backend has no newsletter endpoint yet.
  subscribeNewsletter: ({ name, email, marketingOptIn }) =>
    http.post('/v1/public/newsletter', { name, email, marketingOptIn }),
}, { pending });

export default websiteApi;
