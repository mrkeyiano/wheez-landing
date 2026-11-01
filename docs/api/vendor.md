# Vendor app API (`/vendor/`)

Client: `src/lib/api/vendor.js`. Mocks: `src/mocks/vendor/` (`workspace.json`, `accounts.json`, `handlers.js`).
All paths are relative to `VITE_API_BASE_URL`. JSON in and out. Authenticated calls send
`Authorization: Bearer <token>` from the vendor session (`localStorage["wheez:session:vendor"]`).
A `401` from any call clears the session and returns the app to the login screen, so **only return 401 for
an invalid or expired token**. Use `422` for validation errors, such as a wrong login code.
Error body: `{ "message": "Human readable", "code": "optional_code" }`; `message` is shown to the user in a toast.

Paths follow the backend spec at <https://wheez-api.civai.co/docs/json> wherever it has the call. Calls marked
**not in backend spec yet** use the path below until the backend adds them.

The app is the lean three-tab design: **Orders**, **Money** (owner only) and **Store**, plus the new-order alert,
accept / decline / Rx-reject sheets, order detail (preparing, rider, handover), "Something's missing", Rx check,
notifications and support chat.

## Auth

The flow is phone → OTP → (not live yet | who's working) → app.

| Call | Method & path | Body | Response |
| --- | --- | --- | --- |
| `requestOtp(phone)` | `POST /v1/vendor/auth/otp/request` | `{ phone }` in E.164 (`"+2348034127765"`) | `{ challengeId }` |
| `verifyOtp(challengeId, code, vendorId?)` | `POST /v1/vendor/auth/otp/verify` | `{ challengeId, code, vendorId? }` | see below. Wrong code → `422 { message, code: "invalid_code" }` |
| `selectStaff(staffId)` | `POST /v1/vendor/auth/staff` · **not in backend spec yet** | `{ staffId }` (store token) | `{ token, expiresAt, user: Staff }` |
| `logout()` | `POST /v1/vendor/auth/logout` · **not in backend spec yet** (the spec's `/v1/auth/logout` is customer-only) | – | `{ ok: true }` |

The app never sends `vendorId`: the design has no branch picker, so the backend should pick the phone's only
store (or its default one).

`verifyOtp` response (`accessToken` is accepted in place of `token`):

```json
{
  "token": "store-scoped token",
  "expiresAt": 1767225600000,
  "application": { "status": "approved" },
  "store": { "id": "st_mama_tees", "name": "Mama Tee's Kitchen", "area": "Yaba" },
  "staff": [{ "id": "sf_tolu", "name": "Tolu", "role": "Owner", "phone": "0803 412 7765" }],
  "workspace": { "...": "optional; when missing the app loads it with the store token (see Workspace)" }
}
```

For a store that is not live yet, return `store: null`, `staff: []` and
`application: { id, status: "pending", businessName, area, agent, steps: [{ label, state: done|cur|next }] }`
(see `accounts.json → pendingApplication`). The app shows the "Your store is almost live" screen.

What the session holds and how it is restored on reload:

| Session contents | Opens on |
| --- | --- |
| `application.status === "pending"` | Not live yet |
| store token, no `user` | Who's working? |
| `user` (after `selectStaff`) | The app (Orders). `user.role === "Owner"` also sees Money and owner settings |

`expiresAt` is a ms epoch; an expired session is dropped on read.

## Workspace

`getWorkspace()` (also used by `bootstrap()`) builds everything the app renders from these reads, in parallel:

| Read | Method & path | Goes into |
| --- | --- | --- |
| Store | `GET /v1/vendor/store` | `store` (and `stats`, if the response has them) |
| Staff | `GET /v1/vendor/staff` | `staff[]` |
| Orders | `GET /v1/vendor/orders?tab=new`, `?tab=active`, `?tab=done` | `orders[]` (the three lists concatenated) |
| Money | `GET /v1/vendor/settlements` | `money` |
| Inbox | `GET /v1/vendor/inbox` · **not in backend spec yet** (optional: a failure leaves it empty) | `inbox[]`, `unread` |
| Support thread | `GET /v1/vendor/support/messages` · **not in backend spec yet** (optional) | `support[]` |

List responses may be a bare array or `{ items | orders | data: [...] }`. Each piece must be in the fixture shape
(`src/mocks/vendor/workspace.json`):

- `store`: `id, name, area, address, status (open|busy|closed), reopen, paused, defaultPrep (min), pickup,
  tone, whatsapp (bool), documents[{ name, sub, status, tone: green|amber|red|grey }]`
- `staff[]`: `{ id, name, role: Owner|Staff, phone }`
- `orders[]`: `{ id, name (customer), items[{ id (line id), n, q, p (walk-in price, naira), add, note, rx? }],
  stage (new|prep|ready|done|declined|missed|cancelled), t (seconds since placed), acceptLeft (s), prep (min),
  prepLeft (s), rider{ phase: finding|assigned|arrived|picked|delivered, eta (s), find (s searching), name, plate,
  partner, late } | null, issue | null, rx, rxOk, rxName?, changes[]?, why?, wzCancel? }`
- `nextOrderNo`: only used by the demo panel to number fake orders
- `money`: `{ balance, schedule: Daily|Weekly, nextPayout{ Daily, Weekly } (display dates), bank (masked),
  payoutFailed, deduction{ orderId, amount, reason, disputed } | null, payouts[{ ref, date, amt, status: Sent|Processing|Failed }] }`
- `stats`: `{ today{ accepted, earned }, week{ orders, earned }, topItems[[name, count]] }`. The app adds the
  orders it holds to these baselines, as the design does.
- `inbox[]`: `{ t, b, time, k: green|amber|red|grey }`, `unread`
- `support[]`: chat history `{ me, text }`
- `demo`: templates for the demo panel only (login phone, carts, Rx order, pharmacy store, default rider,
  pending application). Not needed from the live API.

## Live updates

`stream(onEvent)` reads `GET /v1/vendor/stream` (server-sent events) with the Bearer token, using `fetch` so the
header can be sent, and reconnects with backoff. Each event's `data` is JSON `{ type, order }`:

- `vendor.order.new`: the order rings (alert screen, inbox note, sound).
- `vendor.order.updated`: the order is replaced, keeping what only the device knows (packing ticks, packing
  checks, photo, typed pickup code). Use it for rider phases, customer replies to an item issue and Wheez cancellations.

The mock stream is silent; new orders come from the demo panel.

## Actions

The UI updates immediately, then calls these in the background. Failures show a toast; the local state is not rolled back.

| Call | Method & path | Body | Notes |
| --- | --- | --- | --- |
| `acceptOrder(id, prepMinutes)` | `POST /v1/vendor/orders/:id/accept` | `{ prepMinutes }` | In spec without a body; `prepMinutes` (10/15/20/30/45) is the design's prep-time sheet |
| `acceptPartial(id, unavailableLineIds, extra)` | `POST /v1/vendor/orders/:id/accept-partial` | `{ unavailableLineIds, unavailable: [{ lineId, qty }], prepMinutes }` | Sent after "Something's missing" when the customer removed the item or did not answer. `unavailable` carries partial quantities, which the spec does not have yet |
| `declineOrder(id, reason, note)` | `POST /v1/vendor/orders/:id/decline` | `{ reason: out_of_stock\|too_busy\|closing_soon\|other, note }` | Too busy → `too_busy`, Closing soon → `closing_soon`, Items finished → `out_of_stock`, Other → `other`; `note` is the label. **Rx reject** also uses this: `reason: "other"`, `note: "Rx rejected: <reason>"` |
| `markReady(id, body)` | `POST /v1/vendor/orders/:id/ready` | `{ checks: { packed, sealed, drinksUpright }, photo }` | In spec without a body |
| `extendPrep(id, minutes)` | `POST /v1/vendor/orders/:id/extend` · **not in backend spec yet** | `{ minutes: 5\|10 }` | The customer is told |
| `handOver(id, code)` | `POST /v1/vendor/orders/:id/handover` · **not in backend spec yet** | `{ code }` | The 4-digit pickup code the rider shows (the order number digits in the design) |
| `reportRider(id, reason)` | `POST /v1/vendor/orders/:id/rider/report` · **not in backend spec yet** | `{ reason: late\|wrong_rider }` | "late" also re-dispatches |
| `approvePrescription(id, checks)` | `POST /v1/vendor/orders/:id/prescription/approve` · **not in backend spec yet** | `{ checks: { valid, nameMatches, inDate } }` | Unlocks Accept |
| `reportItemIssue(id, issue)` | `POST /v1/vendor/orders/:id/item-issue` · **not in backend spec yet** | `{ missing: [{ lineId, qty }], swaps: [{ name, price }], message }` | `swaps: []` = "No swap, just remove it". The customer's answer comes back as `vendor.order.updated` |
| `sendOrderMessage(id, text)` | `POST /v1/vendor/orders/:id/messages` · **not in backend spec yet** | `{ text }` | Chat with the customer through Wheez while waiting |
| `updateStore(patch)` | `PATCH /v1/vendor/store` | see below | |
| `addStaff(staff)` | `POST /v1/vendor/staff` | `{ name, phone (E.164), role }` | Response `{ id, ... }`; sends an SMS invite. The design offers Staff/Owner, so `role` is `staff` or `owner` (the spec allows `manager\|staff`) |
| `removeStaff(id)` | `DELETE /v1/vendor/staff/:id` | – | |
| `setPayoutSchedule(schedule)` | `PUT /v1/vendor/settlements/schedule` · **not in backend spec yet** | `{ schedule: Daily\|Weekly }` | |
| `disputeDeduction(orderId)` | `POST /v1/vendor/settlements/disputes` · **not in backend spec yet** | `{ orderId }` | Photo upload to be added |
| `markInboxRead()` | `POST /v1/vendor/inbox/read` · **not in backend spec yet** | – | When Notifications opens with unread items |

`updateStore(patch)` sends one of these patches:

| Action | Patch | In spec? |
| --- | --- | --- |
| OPEN / BUSY / CLOSED | `{ status, paused }` | `paused` yes, `status` **not yet** |
| Reopen in 30 min / 1 hour / Tomorrow | `{ status: "closed", reopenIn }` | **not yet** |
| Reopen after auto-pause | `{ paused: false, status: "open" }` | `paused` yes |
| Default prep time | `{ prepTime, defaultPrepMinutes }` | `prepTime` yes (`<15`, `15-30`, `30-45`, `45+` from the minutes), `defaultPrepMinutes` **not yet** |
| WhatsApp alerts | `{ channels: ["push", "whatsapp"] }` or `["push"]` | yes |
| Pickup instructions | `{ pickupInstructions }` | **not yet** |
| Alert tone | `{ alertTone }` | **not yet** |

These calls wait for the response:

| Call | Method & path | Body | Response |
| --- | --- | --- | --- |
| `sendSupportMessage(text)` | `POST /v1/vendor/support/messages` · **not in backend spec yet** | `{ text }` | `{ reply?: { me: false, text } }` |

Not wired to the API (the design only shows a toast): talk to your agent, WhatsApp support, legal links, test sound,
packing ticks and checks (sent with `markReady`).

## Mock behaviour (`VITE_USE_MOCKS=true`)

- Any phone with 10+ digits gets a code. **Any 6-digit code works except `000000`**, which returns the "wrong code" error.
- **`803 000 0000`** (any form ending in those 10 digits) signs in to a store that is not live yet.
- Any other number signs in to **Mama Tee's Kitchen**; "Who's working?" shows Tolu (Owner), Ada and Musa (Staff).
- "Store not live yet? Check your status" jumps straight to the sample pending store while `VITE_DEMO_TOOLS` is on;
  otherwise it sends a code and the verify response decides.
- Support replies use the design's canned text and timings.
- The live clock (accept countdown, missed orders, prep timer, rider ETA, rider search time) runs in every mode.
  Two simulations only run with mocks: the rider delivering 45 s after handover, and the item being removed when the
  customer does not answer within 5 minutes. Against the live API those come from the stream.
- The demo panel (device switch, hero flow, problem flow, demo events) shows when `VITE_DEMO_TOOLS` is not `false`.
