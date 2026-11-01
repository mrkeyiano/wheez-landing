# Admin dashboard API (`/admin/`)

Client: `src/lib/api/admin.js`. Mocks: `src/mocks/admin/handlers.js` + fixtures in `src/mocks/admin/*.json`.
All paths are relative to `VITE_API_BASE_URL`. Every call except `login` sends `Authorization: Bearer <token>`.
A `401` from any call clears the session and the dashboard returns to the login screen.

Errors are JSON: `{ "message": "Human readable", "code": "machine_code" }` with a 4xx/5xx status.

## Auth

| Method | Path | Body | Response |
| --- | --- | --- | --- |
| POST | `/v1/admin/auth/login` | `{ email, password }` | `{ token, user: { name, email, role }, expiresAt }` |
| POST | `/v1/admin/auth/logout` | – | `{ ok: true }` |
| GET | `/v1/admin/auth/me` | – | `{ user: { name, email, role } }` (401 if the token is no longer valid) |

- `role` is one of `Admin`, `Reviewer`, `Pharmacist reviewer`, `Support`.
- `expiresAt` is a ms epoch (optional). The client signs out when it passes.
- Login errors used by the UI: `404 unknown_email` → "No admin account with that email", `401 invalid_credentials` → "Wrong email or password".

Session storage key: `localStorage["wheez:session:admin"]`.

Role rules enforced in the UI (the API must enforce them too):
- Verifying a prescription when `settings.pharmReviewer` is on: `Pharmacist reviewer` or `Admin`.
- Inviting, removing or changing roles of team members: `Admin` only.

### Mock credentials

Any fixture team email with **any password of 8+ characters**:

| Email | Role |
| --- | --- |
| ada@wheez.ng | Admin |
| kunle@wheez.ng | Reviewer |
| halima@wheez.ng | Pharmacist reviewer |
| joy@wheez.ng | Support |

## Bootstrap

`GET /v1/admin/bootstrap` → everything the dashboard renders on load.

```jsonc
{
  "catalog": {
    "stores": [{ "id": "yak", "name": "Yakojeun", "cat": "Food", "area": "Lekki", "x": 62, "y": 68,
                 "contact": "Grace Ikenna", "phone": "0803 555 0142", "img": "/assets/yakojeun.png" }],
    "menus": { "yak": [{ "name": "Bibimbap", "price": 2100 }, { "name": "Amoxicillin 500mg", "price": 3500, "rx": true }] },
    "customers": [{ "id": "CU-1001", "name": "Tolu Adebayo", "phone": "0803 412 7765" }],
    "partners": [{ "id": "indrive", "name": "inDrive", "color": "#6E9E2F", "pre": "IND" }],
    "riders": { "indrive": [{ "name": "Emeka O.", "plate": "LAG 482 KJA" }] },
    "sides": ["Kimchi", "Zobo"]
  },
  "config": {
    "partnerStatus": { "indrive": { "enabled": true, "status": "Connected", "uptime": 99.8, "resp": 420 } },
    "platforms": { "chowdeck": { "name": "Chowdeck", "connect": true, "shots": true, "visible": true, "discount": 15,
                                 "cats": { "Food": true, "Groceries": true, "Pharmacy": true, "More": true } } },
    "settings": { "discType": "percent", "discount": 15, "...": "see src/mocks/admin/config.json" },
    "templates": { "Quote ready": "Hi {name}, your {store} cart is ready: ..." },
    "banners": [{ "id": "BN-1", "name": "Weekend free delivery", "img": "https://cdn/.../banner.jpg",
                  "w": 1080, "h": 540, "linkType": "page", "target": "home", "url": "", "active": true }],
    "team": [{ "name": "Ada Eze", "email": "ada@wheez.ng", "role": "Admin" }]
  },
  "seed": {
    "pastOrders": [], "appOrders": [], "issueOrders": [], "waitingIssueOrder": {},
    "reviewQueue": [], "disputeNotes": [], "storeSetup": {}, "storeOverrides": {}, "expiredDocs": {}
  },
  "applications": [{ "id": "WZV-482913", "status": "New", "biz": "Ofada Republic", "type": "Restaurant / food spot",
                     "area": "Yaba", "owner": "Kemi Adebayo", "phone": "0809 214 7730", "bank": "GTBank",
                     "acct": "0123948812", "acctName": "OFADA REPUBLIC LTD", "ago": 38,
                     "docs": [{ "name": "CAC certificate", "no": "RC 1948823", "file": "CAC_certificate.pdf", "req": 1 }],
                     "log": [], "...": "see src/mocks/admin/applications.json" }]
}
```

Notes:
- `customers[].id` is the stable id; orders reference customers by index into this list (`cust`).
- Banner `img` is an image URL. Mock banners have `img: ""` plus `art: { title, sub, bg }`, which the client renders into an image.
- `seed` mirrors the prototype's seeded orders and review queue. The dashboard also generates 30 days of order
  history and a live order stream on the client (the prototype's simulation). When the live API is ready, replace
  `seed` with real `orders`, `refunds`, `reviews`, `disputes` and `notifications` lists and drop the client simulation in
  `logic.js` (`seed()`, `spawn()`, `simStep()`).

- `applications` are the vendor applications submitted on the website (`/sell`), shown on the Applications page. The
  client fills in defaults for missing optional fields (hours, prep, `bankOk`, `pinOk`, `reviewer`, …) and prepends a
  "Submitted on wheez.ng/sell" log entry. `docs[].file` is `null` when the vendor has not uploaded the file yet and `""`
  when the check has no file (e.g. a registration number only). `ago` is minutes since submission. If the field is
  missing the page is just empty. The live API serves the same list at `GET /v1/admin/applications?kind=vendor&status=`
  and one application at `GET /v1/admin/applications/:id`.

## Actions

The dashboard updates its UI immediately and then calls the endpoint. Every action returns `{ ok: true, ... }`;
on error the message is shown as a toast.

| Action (client fn) | Method & path | Body |
| --- | --- | --- |
| cancelOrder | POST `/v1/admin/orders/:orderId/cancel` | – |
| addOrderNote | POST `/v1/admin/orders/:orderId/notes` | `{ text }` |
| renotifyStore | POST `/v1/admin/orders/:orderId/renotify-store` | – |
| applyIssueFallback | POST `/v1/admin/orders/:orderId/issues/:issueId/apply-fallback` | – |
| createRefund | POST `/v1/admin/orders/:orderId/refunds` | `{ amount, type: "Full" \| "Partial" }` |
| approveRefund | POST `/v1/admin/refunds/:refundId/approve` | – |
| retryDispatch | POST `/v1/admin/orders/:orderId/dispatch/retry` | – |
| assignRider | POST `/v1/admin/orders/:orderId/dispatch/assign` | `{ partner, quoteKey, rider, price }` |
| approveReview | POST `/v1/admin/reviews/:reviewId/approve` | `{ orderId, quote }` |
| rejectReview | POST `/v1/admin/reviews/:reviewId/reject` | `{ reason }` |
| requestReupload | POST `/v1/admin/reviews/:reviewId/request-reupload` | `{ message }` |
| requestPrescription | POST `/v1/admin/reviews/:reviewId/request-prescription` | – |
| verifyPrescription | POST `/v1/admin/reviews/:reviewId/prescription` | `{ verified }` |
| settleDispute | POST `/v1/admin/disputes/:disputeId/settle` | `{ outcome: "Upheld" \| "Rejected" }` |
| setStorePaused | POST `/v1/admin/stores/:storeId/pause` or `/activate` | – |
| reopenStore | POST `/v1/admin/stores/:storeId/reopen` | – |
| renewStoreDocument | POST `/v1/admin/stores/:storeId/documents/renew` | `{ document, expires }` |
| remindStoreDocument | POST `/v1/admin/stores/:storeId/documents/remind` | `{ document }` |
| retryStorePayout | POST `/v1/admin/stores/:storeId/payouts/retry` | – |
| approveApplication | POST `/v1/admin/applications/:id/approve` | `{ commissionPct? }` (default 15) |
| requestApplicationInfo | POST `/v1/admin/applications/:id/request-info` | `{ items: string[], message }` |
| rejectApplication | POST `/v1/admin/applications/:id/reject` | `{ reason }` |
| resendApplicationLogin | POST `/v1/admin/applications/:id/resend-login` | – |
| setCustomerBlocked | POST `/v1/admin/customers/:customerId/block` or `/unblock` | – |
| updatePlatform | PATCH `/v1/admin/platforms/:key` | any of `{ connect, shots, visible }` |
| addPlatform | POST `/v1/admin/platforms` | `{ key, name }` |
| setPartnerEnabled | PATCH `/v1/admin/partners/:partnerId` | `{ enabled }` |
| reconnectPartner | POST `/v1/admin/partners/:partnerId/reconnect` | – |
| resendNotification | POST `/v1/admin/notifications/resend` | `{ type, channel }` |
| saveTemplate | PUT `/v1/admin/templates/:name` | `{ body }` |
| createBanner | POST `/v1/admin/banners` | `{ id, name, img, w, h, linkType, target, url, active }` |
| updateBanner | PATCH `/v1/admin/banners/:id` | partial banner |
| deleteBanner | DELETE `/v1/admin/banners/:id` | – |
| saveSettings | PUT `/v1/admin/settings` | full settings object (incl. `team`) |
| inviteTeamMember | POST `/v1/admin/team/invites` | `{ name, email, role }` |
| testWebhook | POST `/v1/admin/integrations/:provider/test-webhook` | – |
| rotateKeys | POST `/v1/admin/integrations/:provider/rotate-keys` | – |

Applications:
- `approveApplication` creates the store and sends the vendor app login (WhatsApp + email, template
  "Vendor login access"). The mock returns `{ ok: true, status: "Approved", storeId }`. The dashboard adds the store
  locally as `ap` + the last 4 digits of the application id.
- `requestApplicationInfo` sends `items` (names of the checklist rows not yet verified, e.g. `"CAC certificate"`) and the
  reviewer's message (template "Application needs info", email + WhatsApp).
- `rejectApplication` sends one of the reasons in the reject dialog (template "Application not approved", email).
- `resendApplicationLogin` is **not in the backend spec yet**. The path above is the proposed one.
- Ticking checklist rows (documents, payout account, map pin) is client-only for now. The spec has no endpoint for it.

Banner images are currently sent as data URLs (the design crops uploads to 1080 × 540 on the client). For the live API
an upload endpoint returning a CDN URL is recommended.

## Customer app bridge

The dashboard and the customer app (`/app/`) still exchange demo state through `localStorage` keys
`wheez:bridge` (customer → admin order progress) and `wheez:admin` (admin → customer banners, platform switches,
paused stores, order outcomes). This only works on the same origin and is replaced by the real API later.
