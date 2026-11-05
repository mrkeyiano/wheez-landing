# Website API (public)

Client: `src/lib/api/website.js`. Every call goes to the live API.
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

### Site data: `GET /v1/public/site-config`, then `GET /v1/public/banks` on demand
- site-config (checked against the live API): `areas` (strings), `savingsRates` keyed `food`/`groceries`/`pharmacy`/`mix` (mapped to the calculator's Food / Groceries / Pharmacy / A bit of everything), `faq` keyed `customers`/`vendors`/`riders` with `[question, answer]` pairs (mapped to the FAQ tabs). `storeLinks`, `platforms` and `support` are also returned but not used yet.
- banks: `{ items: [{ code, name }] }`, loaded separately (`loadBanks`) the first time a payout step shows, so a bank-service outage only affects the bank field (it shows a retry message). Names fill the bank pickers; the client keeps name → code for `banks/resolve` and `payouts.bankCode`.
- Business types and what each sells are fixed on the frontend (`applicationOptions.js`), since the type is an API enum.

Normalised: `{ areas: string[], savingsRates, faq }`. FAQ tabs missing from the response (`Customers`, `Vendors`, `Riders`) show the empty state.

### Phone verification: `POST /v1/public/otp/request`, `POST /v1/public/otp/verify`
- Request `{ phone, purpose: "vendor_application" | "rider_application" }` → `{ challengeId }`. Both application forms verify the phone (vendor on the Contact step, rider on About you) before they can continue.
- Verify `{ challengeId, code }` → applicant token, read from `applicantToken`, `token` or `accessToken` *(assumed)*. It is sent as `Authorization: Bearer` on uploads, drafts and submit.

### `POST /v1/public/banks/resolve`
Body `{ bankCode, accountNumber }` → `{ accountName }`. Errors show under the account field.

### Uploads: `POST /v1/public/uploads`
Body `{ purpose, contentType, sizeBytes }` (≤ 5 MB) → `{ key, putUrl }` *(assumed; `uploadUrl`/`url` and `uploadKey` also accepted)*. The client PUTs the file to `putUrl`, then refers to it as `{ key, name }`.
Purposes used by the application forms: `logo` and `photo` (vendor). The forms no longer collect documents (the backend dropped `documents` from both application bodies); the other purposes (`cac`, `id`, ...) are only used by the status page's re-upload.

### `POST /v1/public/applications/vendor` and `/rider`
JSON `{ data, consents }`, built by `vendorPayload()` / `riderPayload()` in `src/apps/website/logic.js`. Before sending, the client:
1. uploads every file and swaps in `{ key, name }`;
2. adds `payouts.bankCode` from the bank list;
3. (vendor) geocodes `location.address, area` with `GET /v1/public/places/autocomplete?q=` and takes the first result's `lat`/`lng` *(assumed `{ items: [{ lat, lng }] }`)*. The design's map pin is a position on a picture, not coordinates, so it isn't sent.

Notes on the vendor body: `business.apps` is `["other"]` when the vendor says they're on other apps, since the design doesn't ask which ones.

Response: `applicationId` (or `id`) → shown as the reference. `409` → the "already applied" panel; any other error → the "couldn't submit" panel.

### Save for later
- `PUT /v1/public/applications/vendor/draft` `{ step, data }` (files left out) autosaves once the phone is verified; `GET` on the same path loads it (applicant token).
- `POST /v1/public/applications/vendor/save-for-later` `{ contact, step, data }` emails or texts a resume link (`contact` is an email or phone).
- `GET /v1/public/applications/{vendor,rider}/resume/{token}` loads that draft. The backend's link carries two params, `?resume_kind=vendor|rider&resume_token=<token>` (an old `?resume=<token>` is treated as vendor). The site picks the endpoint from `resume_kind`, fills the form (`vendorFromDraft` / `riderFromDraft` in `src/apps/website/logic.js`), opens the matching apply page and asks the applicant to re-verify their phone and re-add files.

### Status: `POST /v1/public/applications/lookup`, `POST /v1/public/applications/lookup/verify`
- Lookup `{ idOrPhone }` → `{ challengeId }` (code goes to the phone on the application).
- Verify `{ challengeId, code }` → `status`, `applicationId` (or `id`), and a token (as for phone verification). Backend statuses map to `review`, `info`, `approved`, `rejected` (see `STATUS` in `src/lib/api/website.js`); a missing status shows "not found".

### `POST /v1/public/applications/{id}/documents`
Re-upload a requested document: upload the file (purpose = kind), then `{ kind: "cac", uploadKey }` with the lookup token → `status` (defaults to review).

### `POST /v1/public/contact`
Body `{ iAm: "customer"|"vendor"|"rider", name, contact, message }`. The form applies the API's minimum lengths (name 2, contact 5, message 5) before sending. The form's "Other" chip is sent as `customer`, and both "Other" and the topic are prefixed to the message, since the API has neither field.

### `POST /v1/public/subscribe`
Body `{ name, email, marketingConsent: true }`. The footer form only sends once the opt-in box is ticked.

## Errors
Errors follow the backend shape `{ error: { code, message, details } }` (`src/lib/http.js`). For `VALIDATION_FAILED`, the field messages in `details` are shown.

## Pending calls (mocked until the backend adds them)
Nothing is pending now. Add a name to `pending` in `src/lib/api/website.js` (and a handler in `src/mocks/website/handlers.js`) for a call the backend doesn't have yet.
