# Website API (public)

Client: `src/lib/api/website.js`. Mocks: `src/mocks/website/handlers.js` + `bootstrap.json`, `applications.json`.
None of these endpoints need auth. Errors use the shared shape `{ message, code }` with a non-2xx status (see `src/lib/http.js`).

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

### `GET /v1/public/site` — bootstrap
Response (same shape as `bootstrap.json`):
```json
{
  "banks": ["Access Bank", "..."],
  "areas": ["Lekki", "...", "Other"],
  "businessTypes": ["Restaurant / food spot", "..."],
  "businessCategories": { "Restaurant / food spot": ["Nigerian", "..."] },
  "savingsRates": { "Food": 0.15, "Groceries": 0.1, "Pharmacy": 0.08, "A bit of everything": 0.12 },
  "faq": { "Customers": [{ "q": "...", "a": "..." }], "Vendors": [], "Riders": [] }
}
```
`businessCategories` keys must match `businessTypes`. `savingsRates` keys feed the savings calculator.

### `POST /v1/public/otp/request`
Body `{ phone: "08031234567", purpose: "vendor_application" }` → `{ sent: true, expiresIn: 300 }`.
`409 { code: "already_applied", message }` when the phone already has an application (message is shown as a toast).

### `POST /v1/public/otp/verify`
Body `{ phone, code, purpose }` → `{ verified: true, verificationToken }`. The token is sent back as `contact.phoneVerificationToken` on submit.
`422 { code: "invalid_code" }` on a wrong code.

### `POST /v1/public/banks/resolve`
Body `{ bank: "GTBank", accountNumber: "0123456789" }` → `{ accountName: "MAMA TEES KITCHEN LTD" }`.
`404 { code: "account_not_found", message }` → shown under the account field.

### `POST /v1/public/applications/vendor` (multipart)
Form parts: `data` = JSON payload, plus one part per file. In `data`, each file is replaced by `{ "file": "<part name>" }`, where the part name is its path (e.g. `documents.idFile`, `business.photos.0`).
Payload: see `vendorPayload()` in `src/apps/website/logic.js` — `business`, `location` (pin is a % position on the map picker), `contact`, `documents`, `payout`, `consent`.
Response `{ applicationId: "WZV-482913", status: "review" }`.
`409 { code: "duplicate" }` → "already applied" panel; any other error → the "couldn't submit" panel.

### `POST /v1/public/applications/vendor/resume-link`
Body `{ to: email-or-phone, draft: <payload without files> + step }` → `{ sent: true }`.

### `POST /v1/public/applications/rider` (multipart)
Same encoding as the vendor application; payload from `riderPayload()`. Response `{ applicationId: "WZR-210123", status: "review" }`.

### `POST /v1/public/applications/status/otp`
Body `{ query: "WZV-482913" | "08031234567" }` → `{ sent: true }` (code goes to the phone on the application).

### `POST /v1/public/applications/status`
Body `{ query, code }` → `{ status, statusToken? }` where `status` is one of `review`, `info` (more info needed), `approved`, `rejected`, `none` (not found).

### `POST /v1/public/applications/documents` (multipart)
Parts `query`, `statusToken`, `kind` (`cac`), `file` → `{ status: "review" }`.

### `POST /v1/public/contact`
Body `{ name, contact, iam: "Customer"|"Vendor"|"Rider"|"Other", topic, message }` → `{ received: true }`.

### `POST /v1/public/newsletter`
Body `{ name, email, marketingOptIn }` → `{ subscribed: true }`.

## Mock behaviour
- Any 6-digit OTP works except `000000` (rejected as wrong).
- Phone `0803 123 4567` counts as already applied (OTP request and submit); a CAC number containing `1234567` is a duplicate on submit.
- Account numbers starting with `000` are not found; other numbers resolve after ~1.1 s to the business/rider name.
- Vendor submit takes ~1.4 s, rider ~1.3 s. The Apply page's "Demo · simulate network error" toggle (shown only when `VITE_DEMO_TOOLS` and mocks are on) makes the next vendor submit fail.
- Status lookups: `WZV-482913` review, `WZV-310557` info, `WZV-771204` approved, `WZV-129930` rejected; IDs submitted in this browser session, any `WZV-` + 6 digits, or a 10–11 digit phone → review; anything else → none.
