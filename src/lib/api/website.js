import { defineApi } from './define';
import { createHttp } from '../http';

// Public (unauthenticated) endpoints used by the marketing website.
// Contract: docs/api/website.md
const http = createHttp(null);

// Applications carry document uploads. They are sent as multipart/form-data:
// a "data" part with the JSON payload (each File replaced by its part name),
// plus one part per file, named by its path in the payload (e.g. "documents.idFile").
function toFormData(payload) {
  const form = new FormData();
  const strip = (v, path) => {
    if (typeof File !== 'undefined' && v instanceof File) {
      form.append(path, v, v.name);
      return { file: path };
    }
    if (Array.isArray(v)) return v.map((x, i) => strip(x, `${path}.${i}`));
    if (v && typeof v === 'object') {
      return Object.fromEntries(Object.entries(v).map(([k, x]) => [k, strip(x, path ? `${path}.${k}` : k)]));
    }
    return v;
  };
  form.append('data', JSON.stringify(strip(payload, '')));
  return form;
}

export const websiteApi = defineApi(() => import('../../mocks/website/handlers.js'), {
  // Option lists and content the site renders (banks, areas, business types, FAQ, savings rates).
  bootstrap: () => http.get('/v1/public/site'),

  // Phone verification for vendor applications.
  requestPhoneOtp: ({ phone, purpose = 'vendor_application' }) =>
    http.post('/v1/public/otp/request', { phone, purpose }),
  verifyPhoneOtp: ({ phone, code, purpose = 'vendor_application' }) =>
    http.post('/v1/public/otp/verify', { phone, code, purpose }),

  // Bank account name lookup (NUBAN).
  resolveBankAccount: ({ bank, accountNumber }) =>
    http.post('/v1/public/banks/resolve', { bank, accountNumber }),

  // eslint-disable-next-line no-unused-vars
  submitVendorApplication: (payload, _opts) =>
    http.post('/v1/public/applications/vendor', toFormData(payload)),
  sendResumeLink: ({ to, draft }) => http.post('/v1/public/applications/vendor/resume-link', { to, draft }),
  submitRiderApplication: (payload) => http.post('/v1/public/applications/rider', toFormData(payload)),

  // Application status: look up by application ID or phone, confirmed with an OTP.
  requestStatusOtp: ({ query }) => http.post('/v1/public/applications/status/otp', { query }),
  verifyStatusOtp: ({ query, code }) => http.post('/v1/public/applications/status', { query, code }),
  reuploadDocument: ({ query, statusToken, kind, file }) => {
    const form = new FormData();
    form.append('query', query);
    if (statusToken) form.append('statusToken', statusToken);
    form.append('kind', kind);
    form.append('file', file, file.name);
    return http.post('/v1/public/applications/documents', form);
  },

  sendContactMessage: (msg) => http.post('/v1/public/contact', msg),
  subscribeNewsletter: ({ name, email, marketingOptIn }) =>
    http.post('/v1/public/newsletter', { name, email, marketingOptIn }),
});

export default websiteApi;
