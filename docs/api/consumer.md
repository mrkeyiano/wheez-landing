# Customer app API (`/app/`)

Client: `src/lib/api/consumer.js`. Requests follow the backend OpenAPI spec (`https://wheez-api.civai.co/docs/json`).
The spec defines no response bodies, so the client reads responses as the backend's TypeScript client describes them
and maps them into the shapes the screens use. Fields marked *(assumed)* aren't in either source and need confirming.

Calls in `PENDING` (bottom of this page) have no backend endpoint yet. They're answered by
`src/mocks/consumer/handlers.js` until the backend adds them; everything else goes to the live API.

Errors: `{ error: { code, message, details } }`; the app shows `message` (validation errors show `details[].message`).
Money in responses is `{ kobo, formatted }`; the app works in naira (`kobo / 100`).

## Auth and session

Stored in `localStorage` under `wheez:session:customer` as `{ token, refreshToken, user, expiresAt }`.
An expired access token is refreshed with `POST /v1/auth/refresh { refreshToken }` before the next call, and a `401`
triggers one refresh + retry (concurrent calls share it). If refresh fails, the session is cleared and the app returns
to onboarding.

| Call | Endpoint | Notes |
|---|---|---|
| `requestOtp(phone)` | `POST /v1/auth/otp/request { phone }` | → `{ challengeId }` (kept for verify and resend) |
| `verifyOtp(challengeId, code)` | `POST /v1/auth/otp/verify { challengeId, code }` | → `{ accessToken, refreshToken, expiresIn, user: { id, name, phone } }`; `name` is split into first/last name |
| `logout(refreshToken)` | `POST /v1/auth/logout { refreshToken }` | session is cleared either way |

## Startup data (`bootstrap`)

Loaded before the app renders, and again after sign-in, linking an app, or pull-to-refresh.

Signed out: only `GET /v1/app/config` (optional; it's the one public read; `/v1/platforms` answers 401 without a session).
Signed in, also: `GET /v1/platforms`, `GET /v1/me`, `GET /v1/home`, `GET /v1/me/addresses`, `GET /v1/connections`, `GET /v1/orders?tab=active|past`,
and `GET /v1/carts/{id}` for each cart on Home (Home only has cart summaries).
If the API rejects the stored session (401 after a failed refresh), the session is cleared and the app starts signed out instead of showing the load error.

| App field | From |
|---|---|
| `platformNames`, `platformDescriptions`, `platforms` | `platforms.items[] { id, name, description, connectEnabled, logoUrl }` |
| `coverageAreas` | `app/config.coverageAreas` *(assumed)* |
| `carts[id]` | cart detail: `store { name, initials, cuisine, imageUrl, addressLine, distanceKm }`, `lines[] { id, qty, name, addon, totalKobo, unavailable }`, `quote { id, deliveryFee, serviceFee, platformTotal }` |
| `savedCartIds`, `defaultCartId` | `home.carts[].id` (the platform comes from `home.carts[].platform`) |
| `banners` | `home.banners[] { id, imageUrl, link }`; `link` is a URL or an app page (`orders`, `profile`, `home`, …) |
| `addresses`, `defaultAddressId` | `me/addresses.items[] { id, kind, label, line, note, isDefault }` |
| `connected` | `connections.items[] { platform, status }` (`status === 'connected'`) |
| `orders` | both order tabs, mapped as below |
| `savingsTotal` | `me.savingsTotal` |

### Orders

`GET /v1/orders/{id}` and the list items are mapped by `toOrder()`:
`id`, `ref` / `payment.ref`, `store { name, initials }`, `lines[]`, `total`, `savings`, `state`, `statusLabel`,
`title`, `subtitle`, `steps[] { label, status }`, `rider { name, vehicleType, plate, etaMinutes }`, `refund { amount }`,
`createdAt` / `dateLabel`.

- Tracking step (0 waiting for store … 7 delivered): the `steps[]` entry with `status: 'current'`, else matched from
  `state` (`check|review` 1, `confirm|accept` 2, `prepar` 3, `rider|dispatch|assigned` 4, `picked` 5,
  `on_the_way|in_transit` 6, `deliver|complete` 7) *(assumed state names)*.
- Declined: `state` matches `declin|reject|fail|cancel`. **Needs the customer** (item issue):
  `attention|action_required|needs_customer|item_issue` *(assumed)*. No rider: `no_rider|rider_unavailable` *(assumed)*.
- Pickup code: `deliveryCode` or `code` *(assumed; not in either source)*. The code card is hidden without it.
- Refund progress: `refund.status` = `initiated|processing|completed` *(assumed)*.
- `title` / `subtitle` from the API are shown on the tracking card when present; otherwise the design's copy.

Live updates: `GET /v1/me/stream` (SSE) while signed in. An event whose data has `orderId` (or an `order.*` event with
`id`) refetches that order; a change of state shows the design's banner. `screenshot.*` with
`{ status: 'quoted', cartId }` loads the quote and shows "Your quote is ready". `cart.*` reloads the startup data.
*(Event names and payloads assumed.)* `GET /v1/orders/{id}/stream` is available as `streamOrder` but not used.

## Delivery-app linking

| Call | Endpoint |
|---|---|
| `requestPlatformOtp(platform, phone)` | `POST /v1/connections/{platform}/otp/request { phone }` → `{ challengeId }` |
| `connectPlatform(platform, { challengeId, code })` | `POST /v1/connections/{platform}/otp/verify { challengeId, code }` |

## Carts and screenshots

| Call | Endpoint |
|---|---|
| `refreshCarts()` | `POST /v1/carts/refresh`, then the startup data is reloaded |
| `cart(id)` | `GET /v1/carts/{id}` |
| `saveCart(id)` | `POST /v1/carts/{id}/save` ("Save to my carts" on a screenshot quote) |
| `saveAddress({ kind, label, line, note })` | `POST /v1/me/addresses`; design kinds Work → `work`, Family/Other → `other`; → `{ id }` replaces the temporary key |
| `readScreenshot({ file })` | see below |

Screenshot reading: the customer picks a PNG/JPG/WebP file (shown in the phone frame), then
1. `POST /v1/screenshots { images: [{ contentType, sizeBytes }] }` → `{ id, uploads: [{ putUrl }] }`,
2. `PUT` the file to `putUrl`,
3. `POST /v1/screenshots/{id}/submit`,
4. poll `GET /v1/screenshots/{id}` every 2 s (up to ~90 s) while `status === 'reading'`.

`quoted` + `cartId` → the cart is loaded and "Check your cart" opens; with `branch` / `differentBranch`
(`{ from, fromKm }`) the "Different branch" screen opens instead *(assumed)*. `unreadable` with a reason mentioning
"not on" / "unsupported" → "Store not on wheez" (store name from `store.name` or `storeName` *(assumed)*); other
`unreadable` → "Couldn't read". `under_review`, or still reading after the poll → "Under review"; the quote arrives later
on the account stream.

The item/quantity edits on "Check your cart" aren't sent: the API has no call to change a cart's lines.

## Orders and payment

| Call | Endpoint |
|---|---|
| `startOrder({ cartId, addressId }, idempotencyKey)` | `POST /v1/carts/{id}/quote { addressId }` (re-quote for the delivery address), then `POST /v1/orders { cartId, quoteId, addressId, method: 'bank_transfer' }` with `Idempotency-Key` (one key per cart until it's paid) → `payment { ref, accountNumber, bankName, accountName, amount, expiresAt }` |
| `confirmPayment({ orderNo })` | `POST /v1/orders/{id}/payment/sent`, then polls `GET /v1/orders/{id}/payment` (3 s, ~90 s) until `status` is `paid|confirmed|succeeded|completed` *(assumed values)*; otherwise "We haven't received your transfer yet" |
| `retryPayment(orderNo)` | `POST /v1/orders/{id}/payment/retry {}` (expired transfer window) |
| `cancelOrder(orderNo)` | `POST /v1/orders/{id}/cancel` (before payment) |
| `order(orderNo)` | `GET /v1/orders/{id}` (after payment, when tracking opens, on stream events) |
| `callRider(orderNo)` | `POST /v1/orders/{id}/rider/call` → `{ phone }`, opened as a `tel:` link |
| `updatePreferences({ orderUpdates } \| { promotions })` | `PATCH /v1/me { prefs: { orderUpdates } \| { deals } }` |

## Pending (no backend endpoint yet, answered by mocks)

Paths are proposals for the backend.

| Call | Proposed endpoint | Mock answer |
|---|---|---|
| `checkCoverage(addressLine)` | `POST /v1/coverage/check { address }` → `{ covered }` | covered if the line names one of 8 Lagos areas |
| `joinWaitlist({ kind: 'area'\|'store'\|'platform', value })` | `POST /v1/waitlist` | `{ ok: true }` |
| `issueOptions(orderNo)` | `GET /v1/orders/{id}/issue/options` → `{ options: [[name, priceNaira]] }` | Beef ₦1,500, Goat meat ₦2,500, Turkey ₦2,050 |
| `respondToIssue(orderNo, { action: 'replace'\|'remove', replacement, amount })` | `POST /v1/orders/{id}/issue/respond` | `{ ok: true }` |
| `requestTopup(orderNo, amount)` | `POST /v1/orders/{id}/topup` → `{ acct, ref, secondsLeft }` | a fixed account, ref `<order>-T1`, 10 min |
| `confirmTopup(orderNo, amount)` | `POST /v1/orders/{id}/topup/confirm` | `{ status: 'received' }` after 3 s |
| `sendIssueMessage(orderNo, text)` | `POST /v1/orders/{id}/issue/messages { text }` → `{ reply }` | a canned store reply |
| `cancelPaidOrder(orderNo, reason)` | `POST /v1/orders/{id}/cancel-paid { reason }` (cancel after payment: item issue, no rider) | `{ ok: true }` |
| `reportProblem(orderNo, { kind, items, photos, resolution })` | `POST /v1/orders/{id}/reports` → `{ caseId, status }` | `#<order>-C1` |

Until these exist, the outcome of an item-issue choice or a paid-order cancel is kept on the order in the app (replacement,
refund amount) on top of what the API returns.

## Not shown any more

The app no longer ships sample data. Without an API answer it shows the design's empty states: no carts on Home, no
orders, no saved addresses (the checkout asks for one), no suggested stores on "Store not on wheez" (the API has no
such call), no promo banners. Ratings after delivery and "Report rider" stay on the device (no endpoint).
