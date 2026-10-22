# Customer app API (`/app/`)

Client: `src/lib/api/consumer.js`. Mocks: `src/mocks/consumer/` (used while `VITE_USE_MOCKS` is not `false`).

All paths are relative to `VITE_API_BASE_URL`. Bodies are JSON. After sign-in, every request sends
`Authorization: Bearer <token>`. A `401` response clears the stored session and returns the user to onboarding.
Errors should return `{ "message": "Human readable text", "code": "machine_code" }`; the app shows `message`.

## Auth

The session is stored in `localStorage` under `wheez:session:customer` as `{ token, user, expiresAt }`.
A stored, unexpired session skips onboarding: splash → Home.

### `POST /v1/auth/otp/request`
Request `{ "phone": "08034127765" }` (10 or 11 digits as typed, leading `0` optional).
Response `{ "sent": true, "expiresIn": 300 }`. Also used by "Resend code".
Mock: rejects numbers that don't match `^0?[789][01]\d{8}$`.

### `POST /v1/auth/otp/verify`
Request `{ "phone": "08034127765", "code": "123456" }`.
Response:
```json
{
  "token": "…",
  "expiresAt": 1767225600000,
  "user": { "id": "cus_…", "firstName": "Tolu", "lastName": "Adebayo", "phone": "08034127765" }
}
```
`expiresAt` is a ms epoch (optional). `firstName` is shown as "Hi, Tolu" on Home; full name and phone on Profile.
Mock: any 6 digits except `000000` succeed after 1.2 s; `000000` returns `401 invalid_code` (the code is cleared and the message shown as a toast).

### `POST /v1/auth/logout`
No body. Response ignored. The client always clears its session.

## Bootstrap

### `GET /v1/app/bootstrap`
Loaded before the app renders (token sent when present). Shape (`src/mocks/consumer/bootstrap.json`):

| Field | Type | Notes |
|---|---|---|
| `carts` | `{ [cartId]: Cart }` | Carts read from the customer's delivery apps / screenshots |
| `platformNames` | `{ chowdeck, glovo, heyfood, screenshot }` | Display names |
| `platformDescriptions` | `{ chowdeck, glovo, heyfood }` | Shown in the connect list |
| `addresses` | `{ [id]: { label, line } }` | Saved delivery addresses; keys `home`, `office`, … (`home` is the default selection) |
| `pastOrders` | `PastOrder[]` | Orders tab → Past |
| `coverageAreas` | `string[]` | Areas Wheez delivers to |
| `replacementOptions` | `[name, price][]` | Options offered when an item is unavailable |
| `savedCartIds` | `string[]` | Carts shown on Home for a returning (signed-in) customer |

`Cart`:
```json
{
  "name": "Yakojeun", "initials": "YK", "img": "/assets/yakojeun.png",
  "platform": "chowdeck", "cat": "Korean", "addr": "Admiralty Way, Lekki Phase 1 · 2.1 km",
  "items": [["2×", "Bibimbap", "Beef, extra egg", 4200]],
  "delivery": 900, "service": 300, "theirs": 12450,
  "orderNo": "WZ-48213", "ref": "NP-482130", "acct": "9012482130",
  "scenario": "normal", "unavailable": [2, 3]
}
```
`items` rows are `[quantity label, name, add-on, line total in naira]`. `theirs` is the price on the delivery app;
Wheez's price is subtotal + `delivery` + `service`. `acct` is the Nova Pay transfer account for this order, `ref` the payment reference.
`scenario` / `unavailable` drive the demo order outcomes (`normal`, `partial`, `declined`, `issue`).

`PastOrder`: `{ key, name, date, items: [[qty, name, price]], total, save, ref, status: "Delivered"|"Declined", refund? }`.

## Delivery-app linking

### `POST /v1/platforms/{platform}/otp`
Request `{ "phone": "…" }` → `{ "sent": true }`. The platform texts the customer a code.

### `POST /v1/platforms/{platform}/connect`
Request `{ "phone": "…", "code": "123456" }` → `{ "connected": true, "platform": "chowdeck", "cartIds": ["place", …] }`.
Mock: 1.8 s; `000000` fails.

## Carts

| Endpoint | Request | Response | Mock |
|---|---|---|---|
| `POST /v1/carts/refresh` | – | `{ "ok": true }` | 1.5 s (pull to refresh) |
| `POST /v1/carts/screenshot` | `{ "sample": "clear" }` (live: multipart upload of the screenshot) | `{ "result": "clear"\|"review"\|"unreadable"\|"branch"\|"notonwiz", "cartId": "shot"\|null }` | 2.6 s; result follows the demo sample picker |
| `POST /v1/coverage/check` | `{ "address": "7 Fola Osibo Rd, Lekki Phase 1" }` | `{ "covered": true }` | 0.9 s; covered if the line contains a coverage area |
| `POST /v1/waitlist` | `{ "kind": "area"\|"store"\|"platform", "value": "Ikorodu" }` | `{ "ok": true }` | |
| `POST /v1/addresses` | `{ "id", "label", "line", "note" }` | saved address | |

## Orders and payments

| Endpoint | Request | Response | Mock |
|---|---|---|---|
| `POST /v1/payments/confirm` | `{ "cartId", "orderNo", "ref", "amount" }` ("I've sent the money") | `{ "status": "paid", … }` | 3 s |
| `POST /v1/orders/{orderNo}/topup/confirm` | `{ "amount": 500 }` | `{ "status": "received" }` | 3 s |
| `POST /v1/orders/{orderNo}/issue/messages` | `{ "text": "…" }` | `{ "reply": "…" }` (store/support reply, may be null) | 1.4 s |
| `POST /v1/orders/{orderNo}/reports` | `{ "kind", "items": [index], "photos": n, "resolution": "Refund"\|"Replace" }` | `{ "caseId", "status" }` | |
| `PATCH /v1/me/preferences` | `{ "orderUpdates": bool }` or `{ "promotions": bool }` | echo | |

Order progress on the tracking screen (store checking → delivered, item issues, refunds) is still simulated on the
client, driven by `stepSeconds`. A live backend should replace it with order status polling or push events.
