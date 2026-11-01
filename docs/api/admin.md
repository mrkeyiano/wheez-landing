# Admin dashboard API (`/admin/`)

Client: `src/lib/api/admin.js`. Paths and request bodies follow the backend OpenAPI spec (`/v1/admin/*`).
All paths are relative to `VITE_API_BASE_URL`. Every call except the sign-in calls sends `Authorization: Bearer <token>`.
A `401` clears the session and the dashboard returns to the sign-in screen. Errors are `{ error: { code, message, details } }`
(see `src/lib/http.js`); the message is shown as a toast.

The spec defines no response bodies. The record shapes below are what the dashboard reads; fields marked *(assumed)*
need confirming with the backend.

## Sign-in

| Step | Call | Body | Response read |
| --- | --- | --- | --- |
| 1. Email a link | POST `/v1/admin/auth/magic-link` | `{ email }` | – |
| 2. Link opens `/admin/?token=…` | POST `/v1/admin/auth/verify` | `{ token }` | `{ accessToken, expiresIn }`, or `{ totpRequired: true }` *(assumed)* |
| 3. If asked, authenticator code | POST `/v1/admin/auth/verify` | `{ token, totp }` | `{ accessToken, expiresIn }` |
| 4. Who signed in | GET `/v1/admin/session` | – | `{ user: { name, email, initials }, role, permissions }` |

- The sign-in screen asks for the work email, then shows "Check your inbox". The token is removed from the address bar
  as soon as it's read. A bad or used link goes back to the email step; a wrong code stays on the code step.
- `role` (`admin` | `reviewer` | `pharmacist_reviewer` | `support`) is shown as `Admin`, `Reviewer`, `Pharmacist reviewer`, `Support`.
- There is no admin refresh or logout endpoint: the session ends at `expiresIn` and "Log out" clears it locally.
- `GET /v1/admin/session` is also called on load to check a stored session is still valid.
- Authenticator setup (`/auth/totp/enroll`, `/auth/totp/confirm`) has no screen yet.

Role rules enforced in the UI (the API must enforce them too):
- Verifying a prescription when `settings.pharmReviewer` is on: `Pharmacist reviewer` or `Admin`.
- Inviting, removing or changing roles of team members: `Admin` only.

## Loading the dashboard

`bootstrap()` reads, in parallel:

| Read | Used as |
| --- | --- |
| GET `/v1/admin/platforms` | `{ items: [{ key, name, connect, shots, visible, discount, cats: { Food: bool, … }, uptime? }] }` |
| GET `/v1/admin/partners` | `{ items: [{ id, name, color, pre }], status?: { [id]: { enabled, status, uptime, resp, successRate? } } }` *(assumed)* |
| GET `/v1/admin/stores` | `{ items: [{ id, name, cat, area, x, y, contact, phone, img, acceptMins?, failingChannels?, ops? }], menus? }` |
| GET `/v1/admin/customers` | `{ items: [{ id, name, phone }] }` |
| GET `/v1/admin/templates` | `{ items: [{ key, name, body }] }` |
| GET `/v1/admin/banners` | `{ items: [{ id, name, img, w, h, linkType, target, url, active }] }` |
| GET `/v1/admin/team` | `{ items: [{ id, name, email, role }] }` |
| GET `/v1/admin/applications` | `{ items: [application] }` (see below) |
| GET `/v1/admin/settings/{section}` × 6 | the section's values (top level or under `value`), version in the `ETag` header or `version` |
| `records()` | orders, review queue, refunds, notifications (below) |

`records()` is also re-read ~0.6 s after every successful action and on every event from `GET /v1/admin/stream`
(event names and payloads aren't specified, so any event triggers a re-read; the demo panel's pause stops this):

| Read | Record shape *(assumed: the dashboard's own record shape)* |
| --- | --- |
| GET `/v1/admin/orders?range=30d` | `{ id, ref, acct, cust (customer id), store, source, method, items: [{ name, qty, price, rx }], platform, ours, stage 0–10, reached, day, min, events: [{ t, day, text, tone }], partner, partnerName, rider, plate, bookingId, riderCost, dist, partial, payStatus, declineReason, issue?, paidMin?, rxVerifiedBy? }` |
| GET `/v1/admin/review` | `{ id, cust, store, source, conf, score, uploadedAt, images, items: [{ name, variant, qty, price, low, rx }], total, address, rx, rxAttached }` |
| GET `/v1/admin/refunds` | `{ id, orderId, amount, type, status, at }` |
| GET `/v1/admin/notifications` | `{ id, cust, toL?, who?, ch, type, ok, day, min, orderId? }` |

Missing fields get neutral defaults (empty, 0, "—"). Stores without per-store operations data show as open with no
documents, staff or payout info. Empty lists show the design's empty states.

Settings are split into the API's sections; empty sections fall back to a blank form:

| Section | Dashboard fields |
| --- | --- |
| pricing | discType, discount, fixed, catDisc, serviceFee, deliveryRule |
| review | autoApprove, reviewAlert, alwaysPharmacy, alwaysAbove |
| pharmacy | rxList, rxRule, pharmReviewer |
| dispatch | weight, radius, retry, fallback, largeCar, largeAbove |
| store-rules | autoDecline, autoPause, busyExtra, issueWindow, disputeWindow, commission, partial |
| app | provider |

Applications: `{ id, status, biz, type, area, owner, phone, bank, acct, acctName, ago (minutes since submission),
docs: [{ name, no, file, req }], log: [{ t, text }], hours?, prep?, … }`. Missing optional fields show "—".

Dispatch quotes are read when an order is selected on the Dispatch page: GET `/v1/admin/dispatch/{orderId}` (with
`?refresh=true` after a retry) → `{ items: [{ key, partner, rider, plate, dist, price, eta, vehicle, score, unsuitable?, bookingId? }] }` *(assumed)*.

## Actions

The dashboard updates its UI immediately, calls the endpoint, then re-reads `records()`.

| Action (client fn) | Method & path | Body |
| --- | --- | --- |
| cancelOrder | POST `/v1/admin/orders/{id}/cancel` | `{}` (reason defaults to `admin`) |
| addOrderNote | POST `/v1/admin/orders/{id}/notes` | `{ text }` |
| renotifyStore | POST `/v1/admin/orders/{id}/renotify` | – |
| createRefund | POST `/v1/admin/orders/{id}/refunds` | `{ mode: "full" \| "partial", amountKobo? (partial), reason }` |
| approveRefund | POST `/v1/admin/refunds/{id}/approve` | – |
| rejectRefund | POST `/v1/admin/refunds/{id}/reject` | `{ reason }` (no screen yet) |
| markRefundPaid | POST `/v1/admin/refunds/{id}/mark-paid` | `{ reference }` (no screen yet) |
| dispatchQuotes | GET `/v1/admin/dispatch/{orderId}` | – |
| retryDispatch | POST `/v1/admin/dispatch/{orderId}/retry` | – |
| assignRider | POST `/v1/admin/dispatch/{orderId}/book` | `{ quoteKey }` |
| approveReview | POST `/v1/admin/review/{id}/approve` | – |
| rejectReview | POST `/v1/admin/review/{id}/reject` | `{ reason }`: the dialog's options map to `prices_unreadable`, `not_a_cart`, `duplicate`, `store_not_supported`, `suspected_tampering` |
| requestReupload | POST `/v1/admin/review/{id}/request-reupload` | `{ message }` (5–500 chars; a default is sent if shorter) |
| requestPrescription | POST `/v1/admin/review/{id}/rx/request` | – |
| verifyPrescription | POST `/v1/admin/review/{id}/rx/verify` | `{ verified }` |
| setStorePaused | POST `/v1/admin/stores/{id}/pause` `{}` or `/resume` | – |
| approveApplication | POST `/v1/admin/applications/{id}/approve` | `{ commissionPct? }` |
| requestApplicationInfo | POST `/v1/admin/applications/{id}/request-info` | `{ items, message }` |
| rejectApplication | POST `/v1/admin/applications/{id}/reject` | `{ reason }` |
| setCustomerBlocked | POST `/v1/admin/customers/{id}/block` `{}` or `/unblock` | – |
| updatePlatform | PATCH `/v1/admin/platforms/{key}` | any of `{ connectEnabled, screenshotsEnabled, visible, discountPct, categories }` |
| addPlatform | POST `/v1/admin/platforms` | `{ name }` |
| setPartnerEnabled | PATCH `/v1/admin/partners/{id}` | `{ enabled }` |
| resendNotification | POST `/v1/admin/notifications/{id}/resend` | – (rows without an id can't be resent) |
| saveTemplate | PUT `/v1/admin/templates/{key}` | `{ body }`; key = template name in snake case, e.g. `quote_ready` *(assumed)* |
| createBanner | POST `/v1/admin/uploads` then POST `/v1/admin/banners` | upload `{ purpose: "banner", contentType, sizeBytes }` → PUT the 1080×540 JPEG to `putUrl`; then `{ name, imageKey, width: 1080, height: 540, linkType, target \| url, active }` |
| updateBanner | PATCH `/v1/admin/banners/{id}` | changed fields; a new image is uploaded first and sent as `imageKey` |
| deleteBanner | DELETE `/v1/admin/banners/{id}` | – |
| reorderBanners | POST `/v1/admin/banners/reorder` | `{ ids }` (no drag-to-reorder in the design yet) |
| saveSettings | PUT `/v1/admin/settings/{section}` for each changed section | the section's fields, `If-Match: <version>` |
| inviteTeamMember | POST `/v1/admin/team/invite` | `{ name, email, role }` |

Banner target "Add a cart" is sent as `add_cart`. The refund dialog has no reason field, so a fixed reason is sent.

## Not in the backend yet

These calls are answered by `src/mocks/admin/handlers.js` (`PENDING` in the client) until the backend adds them; the
dashboard's change is local only:

| Action | Proposed path |
| --- | --- |
| applyIssueFallback | POST `/v1/admin/orders/{id}/issues/{issueId}/apply-fallback` |
| settleDispute | POST `/v1/admin/disputes/{id}/settle` `{ outcome }` (the API has no disputes list either) |
| reopenStore | POST `/v1/admin/stores/{id}/reopen` |
| renewStoreDocument | POST `/v1/admin/stores/{id}/documents/renew` `{ document, expires }` |
| remindStoreDocument | POST `/v1/admin/stores/{id}/documents/remind` `{ document }` |
| retryStorePayout | POST `/v1/admin/stores/{id}/payouts/retry` |
| resendApplicationLogin | POST `/v1/admin/applications/{id}/resend-login` |
| reconnectPartner | POST `/v1/admin/partners/{id}/reconnect` (`/healthcheck` only probes) |
| testWebhook | POST `/v1/admin/integrations/{provider}/test-webhook` (`/integrations/{capability}/{provider}/test` probes a provider) |
| rotateKeys | POST `/v1/admin/integrations/{provider}/rotate-keys` |

Ticking application checklist rows (documents, payout account, map pin) is client-only; the spec has no endpoint.

Spec reads with no screen yet: search, alerts, nav-counts, overview, attention, board, bookings, payments summary,
transactions (+ CSV), reconciliation, audit, provider calls, integrations, pricing simulate, manual dispatch, booking
status, store edit and platform links. The dashboard computes its KPIs, board and payments views from `records()`.
