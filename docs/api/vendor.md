# Vendor app API (`/vendor/`)

Client: `src/lib/api/vendor.js`. Mocks: `src/mocks/vendor/` (`workspace.json`, `accounts.json`, `handlers.js`).
All paths are relative to `VITE_API_BASE_URL`. JSON in and out. Authenticated calls send
`Authorization: Bearer <token>` from the vendor session (`localStorage["wheez:session:vendor"]`).
A `401` from any call clears the session and returns the app to the login screen, so **only return 401 for
an invalid or expired token**. Use `422` for validation errors, such as a wrong bank-verification code.
Error body: `{ "message": "Human readable", "code": "optional_code" }`; `message` is shown to the user in a toast.

## Auth

The flow is phone → OTP → (pending application | staff picker) → app.

| Call | Method & path | Body | Response |
| --- | --- | --- | --- |
| `requestOtp(phone)` | `POST /v1/vendor/auth/otp` | `{ phone }` (e.g. `"08031234567"`) | `{ ok: true, expiresIn: 300 }` |
| `verifyOtp(phone, code)` | `POST /v1/vendor/auth/otp/verify` | `{ phone, code }` | see below. Wrong code → `401 { message, code: "invalid_code" }` |
| `selectStaff(staffId)` | `POST /v1/vendor/auth/staff` | `{ staffId }` (store token) | `{ token, expiresAt, user: Staff }` |
| `logout()` | `POST /v1/vendor/auth/logout` | – | `{ ok: true }` |

`verifyOtp` response:

```json
{
  "token": "store-scoped token",
  "expiresAt": 1767225600000,
  "application": { "status": "approved" },
  "store": { "id": "st_mama_tees", "name": "Mama Tee's Kitchen", "branch": "Lekki Phase 1" },
  "staff": [{ "id": "sf_tolu", "name": "Tolu", "role": "Staff", "scope": "orders", "phone": "0803 412 7765" }],
  "workspace": { "...": "optional, same shape as GET /v1/vendor/workspace" }
}
```

For an application that is still under review, return `store: null`, `staff: []` and
`application: { id, status: "pending", businessName, currentStep, steps: [{ label, sub }] }` (see
`accounts.json → pendingApplication`). `currentStep` is the zero-based index of the step in progress.

What the session holds and how it is restored on reload:

| Session contents | Opens on |
| --- | --- |
| `application.status === "pending"` | Application status screen |
| store token, no `user` | Staff picker |
| `user` (after `selectStaff`) | The app (Orders) |

`expiresAt` is a ms epoch; an expired session is dropped on read.

## Workspace

`GET /v1/vendor/workspace` → everything the app renders. Shape = `src/mocks/vendor/workspace.json`:

- `store`: `id, name, initials, address, branch, branches[], pricingRule` (the % below the menu price that customers pay),
  `commissionRate` (e.g. `0.1735`), `status` (`open|busy|closed`), `defaultPrep` (min), `autoAccept`,
  `notifications{sound,whatsapp,email}`, `tone`, `fallbackPhone`, `pickup`, `hoursOpen{Mon..Sun: bool}`,
  `rating`, `ratingCount`, `ownerPhone`
- `pharmacy`: `{ name, branch }`. The linked pharmacy store, shown when a prescription order arrives
- `staff[]`: `{ id, name, role: Staff|Manager|Owner, scope, phone }`
- `menu`: `[[categoryName, [[itemName, price], ...]], ...]`
- `orders[]`: `{ id, name (customer), items[{ n, q, p, add, note, rx }], t (seconds since placed), status
  (new|issue|prep|ready|out|done|declined|cancelled), acceptLeft, prep, prepLeft, packed{}, checks{}, photo,
  rider{ phase: coming|arrived|verified, eta, name, plate, vehicle } | null, issue | null, allergy?, why?, rating?, outLeft? }`
- `nextOrderNo`: number used for new order ids (`WZ-<n>`)
- `history[]`: `{ id, name, date, items (text), gross, status: Completed|Refunded|Declined|Cancelled, refund?, why?, rating?, age (days) }`
- `today`: `{ ordersBase, earnedBase, avgPrep }`
- `earnings`: `{ balance, bank, schedule: Daily|Weekly, breakdown{Today|Week|Month: [gross, commission, refunds, adjustments]}, payouts[{ id, date, amt, status: Sent|Processing|Failed }] }`
- `performance`: `{ revenue7[7], revenue30[30] (₦ thousands per day), kpis[[label, value, target, onTarget]] }`
- `promotions[]`: `{ key, title, desc, fund, impact, joined }`
- `reviews[]`: `{ id, name, stars, text, date, reply|null }`
- `inbox[]`: `{ t, b, time }`, `unread`
- `support[]`: chat history `{ me, text }`
- `demo`: templates for the demo panel only (riders, sample food/rx orders, pending application). Not needed from the live API.

## Actions

The UI updates immediately, then calls these in the background. Failures show a toast; the local state is not rolled back.

| Call | Method & path | Body |
| --- | --- | --- |
| `acceptOrder(id, prepMinutes)` | `POST /v1/vendor/orders/:id/accept` | `{ prepMinutes }` |
| `declineOrder(id, reason)` | `POST /v1/vendor/orders/:id/decline` | `{ reason }` |
| `reportItemIssue(id, issue)` | `POST /v1/vendor/orders/:id/item-issue` | `{ missing: {itemIndex: qty}, offers: [{ n, p, base }], message }` |
| `startPreparing(id, prepMinutes)` | `POST /v1/vendor/orders/:id/start` | `{ prepMinutes }` |
| `extendPrep(id, minutes)` | `POST /v1/vendor/orders/:id/extend` | `{ minutes }` |
| `markReady(id, checks)` | `POST /v1/vendor/orders/:id/ready` | `{ checks: { packed, seal, drinks } }` |
| `verifyRider(id)` | `POST /v1/vendor/orders/:id/rider/verify` | – |
| `handOver(id)` | `POST /v1/vendor/orders/:id/handover` | – |
| `reportRider(id, reason)` | `POST /v1/vendor/orders/:id/rider/report` | `{ reason: late|wrong_rider }` |
| `acceptPrescription(id, checks)` | `POST /v1/vendor/orders/:id/prescription/accept` | `{ checks: { valid, name, date } }` |
| `saveOrderPhoto(id)` | `POST /v1/vendor/orders/:id/photo` | – (upload to be added) |
| `setStoreStatus(status, reopen?)` | `PUT /v1/vendor/store/status` | `{ status, reopen }` |
| `setItemAvailability(name, available)` | `PUT /v1/vendor/menu/availability` | `{ name, available }` |
| `addMenuItem(item)` | `POST /v1/vendor/menu/items` | `{ name, price, category }` |
| `addMenuCategory(name)` | `POST /v1/vendor/menu/categories` | `{ name }` |
| `switchBranch(branch)` | `PUT /v1/vendor/store/branch` | `{ branch }` |
| `updateSettings(patch)` | `PATCH /v1/vendor/store/settings` | any of `{ pickup, hoursOpen, defaultPrep, autoAccept, notifications, tone }` |
| `addStaff(staff)` | `POST /v1/vendor/staff` | `{ phone, role }` (sends SMS invite) |
| `removeStaff(phone)` | `DELETE /v1/vendor/staff/:phone` | – |
| `uploadDocument(name)` | `POST /v1/vendor/documents` | `{ name }` (file upload to be added) |
| `setPayoutSchedule(schedule)` | `PUT /v1/vendor/payouts/schedule` | `{ schedule }` |
| `disputeRefund(orderId, photos)` | `POST /v1/vendor/disputes` | `{ orderId, photos }` |
| `setPromotion(key, joined)` | `PUT /v1/vendor/promotions/:key` | `{ joined }` |
| `replyToReview(reviewId, text)` | `POST /v1/vendor/reviews/:id/reply` | `{ text }` |

These calls wait for the response:

| Call | Method & path | Body | Response |
| --- | --- | --- | --- |
| `resolveBankAccount(accountNumber)` | `GET /v1/vendor/bank/resolve?accountNumber=` | – | `{ accountName, bankName }` |
| `requestBankOtp(accountNumber)` | `POST /v1/vendor/bank/otp` | `{ accountNumber }` | `{ ok, sentTo }` |
| `verifyBankAccount({ accountNumber, code })` | `POST /v1/vendor/bank/verify` | – | `{ bank: "Access Bank •••• 1234" }`; wrong code → `422` |
| `sendSupportMessage(text)` | `POST /v1/vendor/support/messages` | `{ text }` | `{ reply?: { me: false, text } }` |

## Mock behaviour (`VITE_USE_MOCKS=true`)

- Any phone with 10+ digits gets a code. **Any 6-digit code works except `000000`**, which returns the "wrong code" error.
- **`08030000000`** signs in to an application that is still under review (pending screen).
- Any other number signs in to **Mama Tee's Kitchen**, then the staff picker shows Tolu, Ada and Mrs Tee.
- A wrong bank-verification code is also `000000`. The account name always resolves to `ADEBAYO TEE ENTERPRISES`.
- The live clock (accept countdowns, rider ETA, delivery) runs in every mode. The "demo order 5 s after sign-in" and the
  simulated customer reply to an item issue only run with mocks. The demo panel shows when `VITE_DEMO_TOOLS` is not `false`.
