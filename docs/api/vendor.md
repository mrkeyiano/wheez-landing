# Vendor app API (`/vendor/`)

Client: `src/lib/api/vendor.js`. Every call goes to the live API, except the ones in its `pending` list (no backend
endpoint yet), which are answered by `src/mocks/vendor/handlers.js` until the backend adds them.
All paths are relative to `VITE_API_BASE_URL`. JSON in and out. Authenticated calls send
`Authorization: Bearer <token>` from the vendor session (`localStorage["wheez:session:vendor"]`).
A `401` from any call clears the session and returns the app to the login screen, so **only return 401 for
an invalid or expired token**. There is no vendor refresh endpoint in the spec (`/v1/auth/refresh` is
customer-only), so the refresh token is stored but unused and an expired access token means logging in again.
Errors use the backend shape `{ "error": { "code", "message", "details" } }` (see `src/lib/http.js`); `message`
(or the field messages for `VALIDATION_FAILED`) is shown in a toast.

The spec defines request bodies but **no response bodies**. Responses are read in the shapes of the vendor SDK
(`VendorAuthResult`, `VendorOrder`, `Settlement`, `VendorStore`, `VendorStaff`, `Money { kobo, formatted }`) and mapped
in `src/lib/api/vendor.js` into the fixture shape below. Mappings marked *(guessed)* need confirming with the backend.

Paths follow the backend spec at <https://wheez-api.civai.co/docs/json> wherever it has the call. Calls marked
**not in backend spec yet** are `pending`: the client answers them from the mock handler (path below is what the
frontend will call once the endpoint exists).

Pending calls and what their stand-in does:

| Call | Stand-in |
| --- | --- |
| `selectStaff` | returns `null`: keeps the current token (the login code already identifies the staff member) |
| `logout` | `{ ok: true }`; the session is cleared locally |
| `extendPrep`, `handOver`, `reportRider`, `approvePrescription`, `reportItemIssue`, `sendOrderMessage` | `{ ok: true }` (nothing reaches the backend) |
| `setPayoutSchedule`, `disputeDeduction`, `markInboxRead` | `{ ok: true }` |
| `getInbox` | empty list, `unread: 0` |
| `getSupportThread` | the design's greeting, "Hi. How can we help today?" |
| `sendSupportMessage` | the design's canned agent replies |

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

`verifyOtp` reads the SDK response `{ accessToken, refreshToken, expiresIn, vendorUser: { id, name, role }, vendors: [{ id, name, branch }] }`
and returns `{ token, refreshToken, expiresAt, user (role Owner|Manager|Staff), store: vendors[0], application }`
(`application` defaults to approved). The fixture-style response below is still accepted:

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
The app shows the "Your store is almost live" screen.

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
| Inbox | `getInbox()` → `GET /v1/vendor/inbox` · **not in backend spec yet** (pending: empty) | `inbox[]`, `unread` |
| Support thread | `getSupportThread()` → `GET /v1/vendor/support/messages` · **not in backend spec yet** (pending: greeting) | `support[]` |

List responses may be a bare array or `{ items | orders | data: [...] }`. New and active orders from the list
(which has no `lines`) are fetched one by one with `GET /v1/vendor/orders/:id` to get their lines.

How SDK responses are mapped:

| Fixture field | From |
| --- | --- |
| `store.status`, `paused` | `paused` or `status: "paused"` → `closed`; else `open`/`busy`/`closed` as given. BUSY isn't stored by the backend |
| `store.defaultPrep` | `prepTime` (minutes if numeric; bucket midpoint `<15`→10, `15-30`→20, `30-45`→30, `45+`→45) |
| `store.whatsapp` | `channels` includes `whatsapp` |
| `store.area/address/pickup/tone/documents` | not in the SDK; app defaults |
| `staff[].role` | `owner/manager/staff` → `Owner/Manager/Staff` |
| `orders[].name` | `customer.firstName` |
| `orders[].items` | `lines[]`: `n` name, `q` qty, `p` = `totalKobo / 100 / qty`, `add` addon |
| `orders[].stage` | `state` *(guessed values)*: pending/placed/paid/awaiting_vendor → new; accepted/preparing → prep; ready/ready_for_pickup → ready; picked_up/out_for_delivery/delivered/completed → done; declined; cancelled/refunded; missed/expired |
| `orders[].t`, `acceptLeft` | seconds since `createdAt`, seconds until `acceptBy` |
| `orders[].rider` | `rider.status` *(guessed)* searching → finding, assigned/en_route → assigned, arrived/at_store → arrived, picked_up/in_transit → picked, delivered; `eta` = `etaMinutes × 60`; `partner` string or `.name` |
| `money.balance` | sum of `net` for settlements not paid *(guessed: no balance field)* |
| `money.payouts` | paid settlements: `ref` id, `date` from `paidAt`, `amt` `net` |
| `money.schedule/nextPayout/bank/deduction`, `stats` | not in the SDK; app defaults |

The workspace shape the app renders:

- `store`: `id, name, area, address, status (open|busy|closed), reopen, paused, defaultPrep (min), pickup,
  tone, whatsapp (bool), documents[{ name, sub, status, tone: green|amber|red|grey }]`
- `staff[]`: `{ id, name, role: Owner|Staff, phone }`
- `orders[]`: `{ id, name (customer), items[{ id (line id), n, q, p (walk-in price, naira), add, note, rx? }],
  stage (new|prep|ready|done|declined|missed|cancelled), t (seconds since placed), acceptLeft (s), prep (min),
  prepLeft (s), rider{ phase: finding|assigned|arrived|picked|delivered, eta (s), find (s searching), name, plate,
  partner, late } | null, issue | null, rx, rxOk, rxName?, changes[]?, why?, wzCancel? }`
- `money`: `{ balance, schedule: Daily|Weekly, nextPayout{ Daily, Weekly } (display dates), bank (masked),
  payoutFailed, deduction{ orderId, amount, reason, disputed } | null, payouts[{ ref, date, amt, status: Sent|Processing|Failed }] }`
- `stats`: `{ today{ accepted, earned }, week{ orders, earned }, topItems[[name, count]] }`. The app adds the
  orders it holds to these baselines, as the design does.
- `inbox[]`: `{ t, b, time, k: green|amber|red|grey }`, `unread`
- `support[]`: chat history `{ me, text }`

## Live updates

`stream(onEvent)` reads `GET /v1/vendor/stream` through the shared `http.stream` (fetch with the Bearer token,
reconnect with backoff). Each event's `data` is JSON `{ type, order }` (or the order itself); the order is mapped
like the workspace orders, fetching its detail when it has no lines:

- `vendor.order.new`: the order rings (alert screen, inbox note, sound).
- `vendor.order.updated`: the order is replaced, keeping what only the device knows (packing ticks, packing
  checks, photo, typed pickup code). Use it for rider phases, customer replies to an item issue and Wheez cancellations.

Order and rider state only changes through these events. The app's clock counts the visible timers down (accept,
prep, rider ETA, rider search, customer reply) but never changes a stage or phase itself: an order is missed when
the stream says so (`state: "missed"` shows the missed-order screen), a rider arrives or delivers when the stream
says so, and auto-pausing after missed orders is the backend's job.

## Actions

The UI updates immediately, then calls these in the background. Failures show a toast; the local state is not rolled back.

| Call | Method & path | Body | Notes |
| --- | --- | --- | --- |
| `acceptOrder(id, prepMinutes)` | `POST /v1/vendor/orders/:id/accept` | none | The spec takes no body, so the prep time picked in the design's sheet (10/15/20/30/45) isn't sent |
| `acceptPartial(id, unavailableLineIds, extra)` | `POST /v1/vendor/orders/:id/accept-partial` | `{ unavailableLineIds }` | Sent after "Something's missing" when the customer removed the item or did not answer. **Gap:** the spec works on whole lines, so a line short by part of its quantity (2 ordered, 1 available) is sent as fully unavailable |
| `declineOrder(id, reason, note)` | `POST /v1/vendor/orders/:id/decline` | `{ reason: out_of_stock\|too_busy\|closing_soon\|other, note? }` | Too busy → `too_busy`, Closing soon → `closing_soon`, Items finished → `out_of_stock`, Other → `other`; `note` is the label. **Rx reject** also uses this: `reason: "other"`, `note: "Rx rejected: <reason>"` |
| `markReady(id, checks)` | `POST /v1/vendor/orders/:id/ready` | none | The spec takes no body, so the packing checks and photo stay on the device |
| `extendPrep(id, minutes)` | `POST /v1/vendor/orders/:id/extend` · **not in backend spec yet** | `{ minutes: 5\|10 }` | The customer is told |
| `handOver(id, code)` | `POST /v1/vendor/orders/:id/handover` · **not in backend spec yet** | `{ code }` | The 4-digit pickup code the rider shows (the order number digits in the design) |
| `reportRider(id, reason)` | `POST /v1/vendor/orders/:id/rider/report` · **not in backend spec yet** | `{ reason: late\|wrong_rider }` | "late" also re-dispatches |
| `approvePrescription(id, checks)` | `POST /v1/vendor/orders/:id/prescription/approve` · **not in backend spec yet** | `{ checks: { valid, nameMatches, inDate } }` | Unlocks Accept |
| `reportItemIssue(id, issue)` | `POST /v1/vendor/orders/:id/item-issue` · **not in backend spec yet** | `{ missing: [{ lineId, qty }], swaps: [{ name, price }], message }` | `swaps: []` = "No swap, just remove it". The customer's answer comes back as `vendor.order.updated` |
| `sendOrderMessage(id, text)` | `POST /v1/vendor/orders/:id/messages` · **not in backend spec yet** | `{ text }` | Chat with the customer through Wheez while waiting |
| `updateStore(patch)` | `PATCH /v1/vendor/store` | see below | |
| `addStaff(staff)` | `POST /v1/vendor/staff` | `{ name, phone (E.164), role: manager\|staff }` | Response `VendorStaff`; sends an SMS invite. The design offers Staff/Owner; the spec can't invite an owner, so **Owner is sent as `manager`**. The design has no name field, so every invite is named **"New staff"** |
| `removeStaff(id)` | `DELETE /v1/vendor/staff/:id` | – | |
| `setPayoutSchedule(schedule)` | `PUT /v1/vendor/settlements/schedule` · **not in backend spec yet** | `{ schedule: Daily\|Weekly }` | |
| `disputeDeduction(orderId)` | `POST /v1/vendor/settlements/disputes` · **not in backend spec yet** | `{ orderId }` | Photo upload to be added |
| `markInboxRead()` | `POST /v1/vendor/inbox/read` · **not in backend spec yet** | – | When Notifications opens with unread items |

`updateStore(patch)` sends only the spec's fields (`paused`, `hours`, `prepTime`, `channels`). When nothing is
left, no request is made and the change only lives on this device:

| Action | Sent | Not stored by the backend yet |
| --- | --- | --- |
| OPEN / BUSY | `{ paused: false }` | BUSY (+15 min for customers) |
| CLOSED | `{ paused: true }` | |
| Reopen in 30 min / 1 hour / Tomorrow | `{ paused: true }` | the reopen time |
| Reopen after auto-pause | `{ paused: false }` | |
| Default prep time | `{ prepTime }` (`<15`, `15-30`, `30-45`, `45+` from the minutes) | the exact minutes |
| WhatsApp alerts | `{ channels: ["push", "whatsapp"] }` or `["push"]` | |
| Pickup instructions | nothing | pickup instructions |
| Alert tone | nothing | alert tone |

Not called: `POST /v1/vendor/devices` (push registration) isn't in the spec.

These calls wait for the response:

| Call | Method & path | Body | Response |
| --- | --- | --- | --- |
| `sendSupportMessage(text)` | `POST /v1/vendor/support/messages` · **not in backend spec yet** | `{ text }` | `{ reply?: { me: false, text } }` |

Not wired to the API (the design only shows a toast): talk to your agent, WhatsApp support, legal links, test sound,
packing ticks and checks (sent with `markReady`).

## Demo panel

`VITE_DEMO_TOOLS=true` shows a small panel with the phone/tablet switch, an offline-banner toggle and "Back to log
in". It never creates orders, riders, payouts or other API data. The design's hero and problem walkthroughs, the
sample pharmacy store and the sample login phone were removed.

## Not shown until the API has them

Fields with no source in the API show "—" or the design's empty state, never sample values: store area and
address, store documents, next payout date, bank account, deductions, top items. Item swaps start empty (the
design's "Beef ₦1,500 / Goat meat ₦2,000" suggestions were sample data).
