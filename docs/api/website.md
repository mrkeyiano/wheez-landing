# Website API (public)

Client: `src/lib/api/website.js`. Mocks: `src/mocks/website/handlers.js` + `bootstrap.json`, `applications.json`.
Most endpoints need no auth; uploads, drafts, submissions and re-uploads use the applicant token from phone verification.

## Routes served by the site

| Page key | Path |
| --- | --- |
| home | `/` |
| how | `/how-it-works` |
| sell | `/sell` |
| apply | `/sell/apply` |
| riders | `/riders` |
| rideApply | `/riders/apply` |
| status | `/status` |
| about | `/about` |
| faq | `/faq` |
| contact | `/contact` |
| legal | `/legal/terms`, `/legal/privacy`, `/legal/refunds`, `/legal/vendor-terms`, `/legal/rider-terms` (`/legal` = terms) |

Unknown paths render home (and the URL is replaced with `/`).

## Endpoints

Request bodies follow the backend OpenAPI spec (`/v1/public/*`). Option labels on the forms are mapped to the API's enum values in `src/apps/website/applicationOptions.js`.

The spec defines no response bodies. The client reads the fields below and normalises them, so screens and mocks only see the normalised shape. Fields marked *(assumed)* are guesses that need confirming with the backend.

### Bootstrap: `GET /v1/public/site-config` + `GET /v1/public/banks`
- site-config is read for `areas` (strings, or objects with `name`), `savingsRates` (`{ Food: 0.15, ... }`, keys feed the savings calculator) and `faq` (`{ Customers: [{ q, a }], Vendors: [], Riders: [] }`) *(assumed shape)*.
- banks: `{ items: [{ code, name }] }`. Names fill the bank pickers; the client keeps name → code for `banks/resolve` and `payouts.bankCode`.
- Business types and what each sells are fixed on the frontend (`applicationOptions.js`), since the type is an API enum.

Normalised (same as `bootstrap.json`): `{ banks: string[], areas: string[], savingsRates, faq }`.

### Phone verification: `POST /v1/public/otp/request`, `POST /v1/public/otp/verify`
- Request `{ phone, purpose: "vendor_application" }` → `{ challengeId }`.
- Verify `{ challengeId, code }` → applicant token, read from `applicantToken`, `token` or `accessToken` *(assumed)*. It is sent as `Authorization: Bearer` on uploads, drafts and submit.

### `POST /v1/public/banks/resolve`
Body `{ bankCode, accountNumber }` → `{ accountName }`. Errors show under the account field.

### Uploads: `POST /v1/public/uploads`
Body `{ purpose, contentType, sizeBytes }` (≤ 5 MB) → `{ key, putUrl }` *(assumed; `uploadUrl`/`url` and `uploadKey` also accepted)*. The client PUTs the file to `putUrl`, then refers to it as `{ key, name }`.
Purposes: `logo`, `photo`, `cac`, `id`, `pcn`, `health`, `licence`, `vehicle_papers`, `selfie`.

### `POST /v1/public/applications/vendor` and `/rider`
JSON `{ data, consents }`, built by `vendorPayload()` / `riderPayload()` in `src/apps/website/logic.js`. Before sending, the client:
1. uploads every file and swaps in `{ key, name }`;
2. adds `payouts.bankCode` from the bank list;
3. (vendor) geocodes `location.address, area` with `GET /v1/public/places/autocomplete?q=` and takes the first result's `lat`/`lng` *(assumed `{ items: [{ lat, lng }] }`)*. The design's map pin is a position on a picture, not coordinates, so it isn't sent.

Notes on the vendor body: `documents.cacNo` must start with RC or BN (the form requires it and upper-cases it); `business.apps` is `["other"]` when the vendor says they're on other apps, since the design doesn't ask which ones.

Response: `applicationId` (or `id`) → shown as the reference. `409` → the "already applied" panel; any other error → the "couldn't submit" panel.

### Save for later: `PUT /v1/public/applications/vendor/draft` + `POST /v1/public/applications/vendor/resume-link`
The draft (`{ step, data }`, files left out) is saved once the phone is verified. **`resume-link` is not in the backend yet**: the design sends a link to an email or phone, `{ to, step, data }`.

### Status: `POST /v1/public/applications/lookup`, `POST /v1/public/applications/lookup/verify`
- Lookup `{ idOrPhone }` → `{ challengeId }` (code goes to the phone on the application).
- Verify `{ challengeId, code }` → `status`, `applicationId` (or `id`), and a token (as for phone verification). Backend statuses map to `review`, `info`, `approved`, `rejected` (see `STATUS` in `src/lib/api/website.js`); a missing status shows "not found".

### `POST /v1/public/applications/{id}/documents`
Re-upload a requested document: upload the file (purpose = kind), then `{ kind: "cac", uploadKey }` with the lookup token → `status` (defaults to review).

### `POST /v1/public/contact`
Body `{ iAm: "customer"|"vendor"|"rider", name, contact, message }`. The form applies the API's minimum lengths (name 2, contact 5, message 5) before sending. The form's "Other" chip is sent as `customer`, and both "Other" and the topic are prefixed to the message, since the API has neither field.

### `POST /v1/public/newsletter`
**Not in the backend yet.** Body `{ name, email, marketingOptIn }` → `{ subscribed: true }`.

## Known gaps
- The rider form has no phone verification in the design, so rider submissions carry no applicant token. If the backend requires one (vendor and rider share the token-gated flow), the rider form needs the same phone + code field as the vendor form.
- Errors follow the backend shape `{ error: { code, message, details } }` (`src/lib/http.js`). For `VALIDATION_FAILED`, the field messages in `details` are shown.

## Mock behaviour
- Any 6-digit OTP works except `000000` (rejected as wrong).
- Phone `0803 123 4567` counts as already applied (OTP request); a CAC number containing `1234567` is a duplicate on submit.
- Account numbers starting with `000` are not found; other numbers resolve after ~1.1 s to the business/rider name.
- Vendor submit takes ~1.4 s, rider ~1.3 s. The Apply page's "Demo · simulate network error" toggle (shown only when `VITE_DEMO_TOOLS` and mocks are on) makes the next vendor submit fail.
- Status lookups: `WZV-482913` review, `WZV-310557` info, `WZV-771204` approved, `WZV-129930` rejected; IDs submitted in this browser session, any `WZV-` + 6 digits, or a 10–11 digit phone → review; anything else → none.
