# API contracts

Endpoints each surface calls, with request bodies from the backend spec and the response fields the client reads (guesses are marked *assumed*). Calls the backend has no endpoint for yet are listed per surface as pending; they're answered by `src/mocks/<surface>/handlers.js` until the endpoint exists.

- [Website](website.md): public endpoints under `/v1/public`
- [Customer app](consumer.md): `/v1` (customer auth, carts, orders, payments)
- [Vendor app](vendor.md): `/v1/vendor`
- [Admin](admin.md): `/v1/admin`

Common rules:

- JSON bodies; file uploads as `multipart/form-data` (see each document).
- Authenticated calls send `Authorization: Bearer <token>` from the login response.
- Errors: `{ "message": "...", "code": "..." }` with a 4xx status. `message` is shown to the user. Return `401` only for a missing, bad or expired token (it signs the user out).
