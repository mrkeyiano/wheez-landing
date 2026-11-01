# Wheez frontend

The web frontend for Wheez. It is a React 18 + Vite 5 multi-page app that holds four surfaces, all built from the Wheez design files:

| Path       | Surface              | What it is                                                                                     | Source design (`../templatev3/`) |
| ---------- | -------------------- | ---------------------------------------------------------------------------------------------- | ------------------------------ |
| `/`        | Marketing website    | Landing pages, vendor and rider applications, application status, FAQ, contact, legal          | `Wheez Website.dc.html`        |
| `/app/`    | Customer app         | Phone sign-up, cart import (connected app or screenshot), quote, Nova Pay checkout, tracking, orders, issues, profile | `Wheez Prototype.dc.html`      |
| `/vendor/` | Vendor (store) app   | Store login, incoming orders, prep, rider handover, item issues, payouts, store settings        | `Wheez Vendor.dc.html`         |
| `/admin/`  | Operations dashboard | Live orders, cart review, dispatch, stores, vendor applications, banners, notifications, settings and team | `Wheez Admin.dc.html`          |

Three design files are not built: `Wheez App Flow.dc.html` is a static storyboard, and `Wheez Prototype (before item-issue update).dc.html` and `Wheez Vendor (before lean redesign).dc.html` are older versions. Brand and legal copy rules are in `../templatev3/CLAUDE.md`.

Everything currently runs on **static JSON data** (`src/mocks/`). Switching to the live API is a build setting, described in [Data and the API](#data-and-the-api).

---

## Contents

- [Quick start](#quick-start)
- [Environment variables](#environment-variables)
- [Project structure](#project-structure)
- [How the app works](#how-the-app-works)
- [The four surfaces](#the-four-surfaces)
- [Authentication](#authentication)
- [Data and the API](#data-and-the-api)
- [Working on the UI](#working-on-the-ui)
- [Demo tools](#demo-tools)
- [Docker](#docker)
- [Deployment (wheez.co)](#deployment-wheezco)
- [Cloudflare](#cloudflare)
- [Rollback and operations](#rollback-and-operations)
- [Troubleshooting](#troubleshooting)
- [Known gaps](#known-gaps)

---

## Quick start

Requirements: **Node 20+** and npm.

```bash
npm install
cp .env.example .env.local      # optional; the defaults run fully on mock data
npm run dev
```

Then open:

- http://localhost:5173/ (website)
- http://localhost:5173/app/ (customer app)
- http://localhost:5173/vendor/ (vendor app)
- http://localhost:5173/admin/ (admin)

Test logins are listed under [Authentication](#authentication).

| Script            | What it does                                          |
| ----------------- | ----------------------------------------------------- |
| `npm run dev`     | Dev server with hot reload                            |
| `npm run build`   | Production build into `dist/`                         |
| `npm run preview` | Serves `dist/` locally to check the production build  |

> In dev, a deep link such as `/app/anything` falls back to the website's `index.html`. Use the surface roots (`/app/`, `/vendor/`, `/admin/`). Production nginx sends each surface's sub-paths to its own `index.html`.

---

## Environment variables

Vite inlines these **at build time**. Changing them means rebuilding. The deploy workflow passes them to Docker as build args.

| Variable               | Default | Purpose                                                                                     |
| ---------------------- | ------- | ------------------------------------------------------------------------------------------- |
| `VITE_API_BASE_URL`    | `""`    | API origin, e.g. `https://api.wheez.co`, no trailing slash. Empty means same origin.          |
| `VITE_USE_MOCKS`       | `true`  | `true`: every API call is answered from the JSON fixtures. `false`: calls go to the live API. |
| `VITE_MOCK_LATENCY_MS` | `500`   | Default latency for mock responses. Some mocks use the design's own timings instead.         |
| `VITE_DEMO_TOOLS`      | `true`  | Shows the design's Demo panels and demo-only hints. Turn it off for production.               |

For local development, put overrides in `.env.local`. It is git-ignored, and `.env.example` documents every variable. The values are read in `src/lib/config.js`.

---

## Project structure

```
frontend/
├── index.html                 Website entry (fonts, title, favicon)
├── app/index.html             Customer app entry
├── vendor/index.html          Vendor app entry
├── admin/index.html           Admin entry
├── vite.config.js             Multi-page build config (4 inputs, bundles in /static)
├── public/
│   ├── favicon.png
│   └── assets/                Design images (logos, store photos, people, illustrations)
├── src/
│   ├── runtime/               Runs a surface's logic class + view
│   │   ├── DCLogic.js         Base class for the logic (state, setState, lifecycle)
│   │   ├── DesignHost.jsx     React component that hosts a logic instance and renders its view
│   │   ├── mount.jsx          mountDesign(): load data, mount, show load-error/retry
│   │   ├── template.jsx       t() and each() helpers used by the views
│   │   └── fullpage.css       Full-height page base (website, customer, admin)
│   ├── lib/
│   │   ├── config.js          VITE_* settings
│   │   ├── http.js            fetch wrapper: JSON, Bearer token, ApiError, 401 → sign out
│   │   ├── auth/session.js    Persistent sessions: customerSession, vendorSession, adminSession
│   │   └── api/
│   │       ├── define.js      defineApi(): routes each call to the live endpoint or its mock
│   │       ├── website.js
│   │       ├── consumer.js
│   │       ├── vendor.js
│   │       └── admin.js
│   ├── mocks/
│   │   ├── util.js            delay, respond, fail, mockToken, sessionExpiry
│   │   ├── website/           bootstrap.json, applications.json, handlers.js
│   │   ├── consumer/          bootstrap.json, customer.json, handlers.js
│   │   ├── vendor/            workspace.json, accounts.json, handlers.js
│   │   └── admin/             catalog.json, config.json, orders.json, handlers.js
│   └── apps/
│       ├── website/           main.jsx, logic.js, View.jsx, design.css, screens/ (one file per page)
│       ├── consumer/          main.jsx, logic.js, View.jsx, design.css, app.css, screens/ (one per screen)
│       ├── vendor/            main.jsx, logic.js, View.jsx, design.css, app.css, screens/
│       └── admin/             main.jsx, logic.js, View.jsx, design.css, Login.jsx, screens/
├── docs/api/                  API contracts per surface (endpoints, payloads, mock behaviour)
├── deploy/
│   ├── nginx/                 default.conf, site.conf, 40-wheez-ssl.sh (optional HTTPS)
│   ├── docker-compose.yml     Used on the server
│   └── remote-deploy.sh       Runs on the server during a deploy
├── Dockerfile                 Build with Node, serve with nginx
└── .github/workflows/         ci.yml (build check), deploy-dev.yml (deploy)
```

---

## How the app works

### One page per surface

Each surface is a separate HTML entry and a separate bundle. Their global styles differ (body background, fonts, keyframes), and separate pages keep those from clashing. Surfaces share code only through `src/runtime` and `src/lib`.

Each `src/apps/<surface>/main.jsx`:

1. imports the surface's CSS (`design.css`, plus `fullpage.css` and/or `app.css`),
2. loads the surface's data with `api.bootstrap()` (mock or live),
3. mounts `DesignHost` with the surface's logic class and root view.

Admin is slightly different. It renders `Login.jsx` until there is a valid session, then loads and mounts the dashboard.

### Logic + view

Each design file was a **template plus a logic class**. The project keeps that split:

- **`logic.js`** is a class that extends `DCLogic`. It holds all state, timers and behaviour, and its `renderVals()` returns one flat object with every value and handler the screens need.
- **`View.jsx` and `screens/*.jsx`** are plain React components. They receive that object as `$` and only render it, for example `{t($.total)}` or `onClick={$.checkout}`.

Some `DCLogic` behaviour differs from plain React state. Read this before editing logic:

- `this.setState(patch)` **merges into `this.state` synchronously**, then re-renders. Code can read the new state on the next line. The design logic relies on this.
- `this.props.data` is the bootstrap payload (the fixture JSON, or the live API response). `this.props` also carries extra props from `main.jsx`, such as `stepSeconds` in the customer app.
- `componentDidMount`, `componentDidUpdate` and `componentWillUnmount` are forwarded from React.
- The app does not use React StrictMode, because the logic runs its own intervals and timeouts and a double mount would start them twice.

The views were generated from the design templates by a one-time converter that applied the design runtime's own rendering rules:

- Text values are wrapped in a `<span>` (`t()`), which some flex layouts depend on.
- Lists render through `each()`.
- Hover and active styles became classes in `design.css` (`.scp0:hover{…}`).

That is why the screens use inline styles: it keeps them identical to the design. The converter is not part of the repo. From now on, edit the JSX directly.

### Asset paths

Images are referenced root-relative (`/assets/...`) and live in `public/assets/`. Vite writes its hashed bundles to `/static/`, so the two never collide. The photos in `public/assets` were downscaled to sensible web sizes. The full-resolution originals are still in `../template/assets/`.

---

## The four surfaces

### Website (`/`)

The logic's `page` state is kept in sync with the URL (History API, back/forward support, scroll-to-top, `document.title` per page). Unknown paths show the home page and replace the URL with `/`.

| Page                | Path                                                                              |
| ------------------- | --------------------------------------------------------------------------------- |
| Home                | `/`                                                                               |
| How it works        | `/how-it-works`                                                                   |
| Sell on Wheez       | `/sell`                                                                           |
| Vendor application  | `/sell/apply`                                                                     |
| Riders              | `/riders`                                                                         |
| Rider application   | `/riders/apply`                                                                   |
| Application status  | `/status`                                                                         |
| About               | `/about`                                                                          |
| FAQ                 | `/faq`                                                                            |
| Contact             | `/contact`                                                                        |
| Legal               | `/legal/terms`, `/legal/privacy`, `/legal/refunds`, `/legal/vendor-terms`, `/legal/rider-terms` (`/legal` shows terms) |

Backend data: banks, areas, savings rates and FAQ (`src/mocks/website/bootstrap.json`). Application form options and their API values: `src/apps/website/applicationOptions.js`.

Forms and the API calls behind them:

- **Vendor application:** phone OTP verification, bank account name lookup, submit, and "save and finish later".
- **Rider application:** submit.
- **Status check:** lookup with OTP, plus document re-upload.
- **Contact form** and **newsletter:** submit.

The application forms send their files as `multipart/form-data` in live mode.

Screens: `src/apps/website/screens/*Page.jsx`.

### Customer app (`/app/`)

The app is a phone-sized UI. On desktop it sits in the device frame from the design. On screens 500px wide or less, the frame fills the viewport (`app.css`).

Main flow:

1. Splash, onboarding, phone, code, notifications.
2. Choose cart method: connect Chowdeck/Glovo/Heyfood, or upload a screenshot.
3. Reading cart, quote, cart, checkout.
4. Pay with Nova Pay (bank transfer), payment received, tracking.

Side screens cover coverage check, "not in your area", store not on Wheez, different branch, item-issue chat, reviewing a change, Nova Pay top-up, reporting a problem, orders, order details and profile.

Backend data: carts, platforms, addresses, past orders, coverage areas and replacement options (`src/mocks/consumer/bootstrap.json`), plus the signed-in customer (`customer.json`).

Still simulated on the client: order-tracking progress (one step every `stepSeconds`, 4s by default), item-issue countdowns and the review timer.

Screens: `src/apps/consumer/screens/` (31 files, named after the design's screen labels).

### Vendor app (`/vendor/`)

The app follows the lean design: phone or tablet layout (picked from the window width; 768px and up is tablet), and full screen on small screens.

Screens:

- **Sign-in:** login, OTP, who's working, not live yet (pending application).
- **Main tabs:** Orders, Money (owner only), Store.
- **Other views:** new-order alert with accept / decline / Rx-reject sheets, missed order, order detail (preparing, rider, handover), something's missing, Rx check, notifications, support chat.

Backend data: everything in `src/mocks/vendor/workspace.json`, which covers the store, staff, orders, money, inbox and support thread. Demo-only templates are under `workspace.demo`.

The live clock (accept countdowns, prep timers, rider ETA) runs in every mode. Two simulations only run with mocks: the rider delivering after handover, and an item being removed when the customer doesn't answer. Against the live API these should arrive through `GET /v1/vendor/stream`.

### Admin (`/admin/`)

Admin is a desktop dashboard with these pages: Overview, Live, Orders, Review (cart review queue), Dispatch, Stores, Applications (vendor applications from the website), Banners, Notifications, Settings (Pricing, Cart review, Pharmacy, Dispatch, Store rules, Team, Integrations…). It also has an order drawer.

Backend data: `src/mocks/admin/` (`catalog.json` holds stores, menus, customers, partners, riders and sides; `config.json` holds platforms, settings, templates, banners and team; `orders.json` holds seeded orders, the review queue, disputes and store overrides).

A procedural 30-day order history and the live order simulation stay in code and read from those fixtures.

**Link to the customer app:** the customer app publishes its orders to `localStorage['wheez:bridge']`, and admin publishes back to `localStorage['wheez:admin']`. Both apps run on the same domain, so an order placed in `/app/` shows up live in `/admin/` in the same browser. This demo link from the design is kept on purpose, and the real API replaces it.

---

## Authentication

### How sessions work

`src/lib/auth/session.js` creates one persistent session per surface:

| Session           | localStorage key           | Contents                                         |
| ----------------- | -------------------------- | ------------------------------------------------ |
| `customerSession` | `wheez:session:customer`   | `{ token, user, expiresAt }`                     |
| `vendorSession`   | `wheez:session:vendor`     | `{ token, user (staff), store, expiresAt, … }`   |
| `adminSession`    | `wheez:session:admin`      | `{ token, user: { name, email, role }, expiresAt }` |

- Sessions survive reloads. An expired session (`expiresAt`, in ms since epoch) counts as signed out.
- `createHttp(session)` sends `Authorization: Bearer <token>` on every call.
- **Any `401` response clears that surface's session** and returns it to its sign-in screen. Signing out in another tab does the same, via the `storage` event.
- So the API must return `401` **only** for a missing, invalid or expired token. Use `422` (or another 4xx) for a wrong verification code, a validation error and similar cases.
- Error responses should be `{ "message": "...", "code": "..." }`. The `message` is shown to the user.

### Per surface

**Customer app** (`/app/`)

1. The phone number goes to `requestOtp`. The "Code sent" toast appears only after it succeeds. Resend works the same way.
2. Typing 6 digits calls `verifyOtp`, which saves the session and continues to the notifications screen.
3. A wrong code clears the input and shows the error in a toast.
4. Returning users with a valid session go from the splash screen straight to Home, with their saved carts, name and phone.
5. **Log out** (Profile) calls the API, clears the session and restarts at onboarding.
6. Connecting a delivery app (Chowdeck/Glovo/Heyfood) is a separate phone + OTP flow that also goes through the API.

**Vendor app** (`/vendor/`)

1. The phone number goes to `requestOtp`, which returns a `challengeId`. The code goes to `verifyOtp` with that `challengeId`. The response contains the store, its staff and the application status.
2. If the application is **pending**, the app shows the "not live yet" screen.
3. Otherwise "Who's working?" opens. Picking staff calls `selectStaff`, saves the session and opens the app. Only an Owner sees the Money tab.
4. On reload, a pending session opens the "not live yet" screen, a store token without staff opens "Who's working?", and a full session goes straight into the app.
5. **Log out** calls the API and clears the session.

**Admin** (`/admin/`)

The design had no login, so `Login.jsx` was added in the dashboard's visual style. It has email + password, inline validation, an error banner, a spinner on submit, show/hide password, and Enter to submit.

- On load, the stored token is checked with `GET /v1/admin/auth/me`.
- The dashboard signs out automatically when `expiresAt` passes.
- The sidebar footer shows the signed-in user (initials, name, role, email) and a **Log out** button. Audit text such as "approved by …" uses the signed-in user's name.
- **Role limits:**
  - Inviting, removing and changing the role of team members is **Admin** only, and nobody can remove themselves.
  - When "Require pharmacist reviewer" is on, prescriptions can be verified by a **Pharmacist reviewer** or an **Admin**.

**Website** (`/`) has no accounts. Phone OTP is used to verify the applicant's number and to check an application's status.

### Test credentials (mock mode only)

These exist only while `VITE_USE_MOCKS=true`.

| Surface  | Credentials                                                                                                           |
| -------- | --------------------------------------------------------------------------------------------------------------------- |
| Customer | Any valid Nigerian number. Any 6-digit code works except `000000`, which gives the wrong-code error.                  |
| Vendor   | `0803 000 0000` = pending application. Any other number with 10+ digits = **Mama Tee's Kitchen**. Code: any 6 digits except `000000`. |
| Admin    | `ada@wheez.ng` (Admin), `kunle@wheez.ng` (Reviewer), `halima@wheez.ng` (Pharmacist reviewer), `joy@wheez.ng` (Support). Any password of 8+ characters. Unknown email → "No admin account with that email"; short password → "Wrong email or password". |
| Website  | OTP: any 6 digits except `000000`. `0803 123 4567` counts as already applied. A CAC number containing `1234567` is a duplicate. Account numbers starting with `000` are not found. |

---

## Data and the API

### How calls are routed

Every surface talks to the backend only through its module in `src/lib/api/`. Each function is defined with `defineApi`:

```js
// src/lib/api/consumer.js
const http = createHttp(customerSession);

export const consumerApi = defineApi(() => import('../../mocks/consumer/handlers.js'), {
  bootstrap: () => http.get('/v1/app/bootstrap'),
  requestOtp: (phone) => http.post('/v1/auth/otp/request', { phone }),
  verifyOtp: (phone, code) => http.post('/v1/auth/otp/verify', { phone, code }),
  // ...
});
```

- With `VITE_USE_MOCKS=true`, `consumerApi.verifyOtp(...)` calls the **mock handler of the same name** in `src/mocks/consumer/handlers.js`. The handler answers from the JSON fixtures with simulated latency.
- With `VITE_USE_MOCKS=false`, it runs the live function next to it and calls `VITE_API_BASE_URL + path`.
- Mocks are loaded with a dynamic `import()`, so a live build never downloads them.

### The fixtures

The JSON under `src/mocks/<surface>/` holds all the data the backend will own. It has the same shape the screens expect, so **the fixtures double as example API responses**. The `bootstrap` call of each surface returns the main payload, and the logic reads it from `this.props.data`.

| Surface  | Fixture files                                     | Bootstrap endpoint          |
| -------- | ------------------------------------------------- | --------------------------- |
| Website  | `bootstrap.json`, `applications.json`             | `GET /v1/public/site`       |
| Customer | `bootstrap.json`, `customer.json`                 | `GET /v1/app/bootstrap`     |
| Vendor   | `workspace.json`, `accounts.json`                 | Composed from `GET /v1/vendor/store`, `/staff`, `/orders`, `/settlements` (see `docs/api/vendor.md`) |
| Admin    | `catalog.json`, `config.json`, `orders.json`, `applications.json` | `GET /v1/admin/bootstrap`   |

To change demo content (stores, menu items, prices, orders, team…), edit the JSON. No code change is needed.

### API contracts

The full endpoint list, request and response shapes, and the behaviour of each mock are in **[`docs/api/`](docs/api/)**:

- [`website.md`](docs/api/website.md): `/v1/public/*`
- [`consumer.md`](docs/api/consumer.md): `/v1/*` (customer auth, carts, coverage, payments, orders)
- [`vendor.md`](docs/api/vendor.md): `/v1/vendor/*`
- [`admin.md`](docs/api/admin.md): `/v1/admin/*`

### Connecting the live API

1. Implement the endpoints in `docs/api/`. Where your real routes or payloads differ, change only the live function in `src/lib/api/<surface>.js`, and map the response to the fixture shape there if needed.
2. Make sure the API allows CORS from the site's origin, or serve the API under the same domain.
3. Build with `VITE_USE_MOCKS=false` and `VITE_API_BASE_URL=https://your-api`. On GitHub, set these as repository variables (see [Deployment](#deployment-devweezco)).

You can move one surface at a time by temporarily pointing a single function at the live API, but the switch itself is global.

### Adding an endpoint

1. Add the live call to `src/lib/api/<surface>.js`, e.g. `cancelOrder: (id) => http.post(`/v1/orders/${id}/cancel`)`.
2. Add a handler with the **same name** to `src/mocks/<surface>/handlers.js`, using the helpers in `src/mocks/util.js`:

   ```js
   export const cancelOrder = (id) => respond({ id, status: 'cancelled' });
   export const failingCall = () => fail('Something went wrong', { status: 422 });
   ```

3. Call it from the logic: `await consumerApi.cancelOrder(id)`. Errors are `ApiError` instances with `.message`, `.status` and `.code`.
4. Document it in `docs/api/<surface>.md`.

Most actions in the vendor and admin apps update the screen immediately and sync in the background. A failed sync shows a toast.

---

## Working on the UI

- **Find a screen** in `src/apps/<surface>/screens/`. Files are named after the design's screen labels (e.g. `PayWithNovaPay.jsx`, `WhosWorking.jsx`) or pages (`SellPage.jsx`).
- **Change what a screen shows** in the screen's JSX.
- **Change a value or handler** in `renderVals()` (or the helper methods it calls) in `logic.js`. The key in the returned object is what the screen reads as `$.key`.
- **Global CSS and keyframes** from the design are in `design.css`. Responsive overrides added for this app are in `app.css`. Keep them separate so the design styles stay easy to compare.
- **Text** is rendered with `t(value)`, which wraps it in a `<span>` like the design did. Keep using it for dynamic text inside flex rows, or the spacing changes.
- **Lists** use `each(list, (item, i) => …)`, which renders nothing if the value is not an array.
- **New images** go in `public/assets/` and are referenced as `/assets/...`.

---

## Demo tools

The designs include "Demo" panels that jump to any screen or trigger events (new order, rider arrived, payment failed, network error, scenario carts…). They are on when `VITE_DEMO_TOOLS=true` (the default for wheez.co). Demo-only hints, such as "demo: any 6 digits", also only show then. Set `VITE_DEMO_TOOLS=false` for production builds.

---

## Docker

The `Dockerfile` has two stages:

1. **build** (`node:20-alpine`): runs `npm ci` and `npm run build`. The `VITE_*` values come from build args.
2. **serve** (`nginx:1.27-alpine`): serves `dist/` with the config in `deploy/nginx/`.

```bash
docker build -t wheez-frontend \
  --build-arg VITE_USE_MOCKS=true \
  --build-arg VITE_DEMO_TOOLS=true \
  --build-arg VITE_API_BASE_URL=https://api.wheez.co \
  .
docker run --rm -p 8080:80 wheez-frontend
# http://localhost:8080  /app/  /vendor/  /admin/  /healthz
```

The nginx setup (`deploy/nginx/`):

- `/app/*`, `/vendor/*` and `/admin/*` fall back to their own `index.html`. Everything else falls back to the website's `index.html` for client-side routes.
- `/app`, `/vendor` and `/admin` without a trailing slash redirect to the slash version.
- Caching: HTML always revalidates, so a deploy shows up immediately. Hashed bundles in `/static/` are cached forever, and images for 7 days.
- gzip, `nosniff`, `SAMEORIGIN` framing and a referrer policy are on. `/admin/` also sends `X-Robots-Tag: noindex`.
- `GET /healthz` returns `ok` and is used by the Docker healthcheck and the deploy script.
- **Optional HTTPS:** if `origin.pem` and `origin.key` are mounted in `/etc/nginx/certs`, `40-wheez-ssl.sh` turns on a 443 server block at container start. Without them the container serves HTTP on port 80 only.

---

## Deployment (wheez.co)

### Pipeline

| Workflow                           | Trigger                                   | Does                                   |
| ---------------------------------- | ----------------------------------------- | -------------------------------------- |
| `.github/workflows/ci.yml`         | Pull requests, pushes to non-`main` branches | `npm ci` and `npm run build`           |
| `.github/workflows/deploy-dev.yml` | Push to `main`, or **Run workflow** manually | Build image → upload → restart on server |

What a deploy does:

1. Checks the SSH secrets are present, and fails with a clear message if they are not.
2. Builds the Docker image on the GitHub runner (with layer cache) and tags it with the commit SHA.
3. Saves the image to `image.tar.gz` and copies it to the server with `docker-compose.yml` and `remote-deploy.sh`, using `sshpass` (password auth).
4. Runs `remote-deploy.sh` on the server, which:
   - installs Docker Engine and the Compose plugin on the first run,
   - loads the image and writes `.env` (`WEB_IMAGE`, `HTTP_PORT`, `HTTPS_PORT`),
   - runs `docker compose up -d`,
   - waits up to 60s for `/healthz`, and prints container logs and fails the job if it never becomes healthy,
   - keeps the newest 3 images for rollback and removes older ones.

Deploys never run in parallel (concurrency group `deploy-dev`).

### GitHub settings

Go to Repository → **Settings → Secrets and variables → Actions**. Add these as repository secrets, or as secrets of the `dev` environment (the workflow creates the environment on its first run).

**Secrets**

| Name              | Required | Value                                                                                               |
| ----------------- | -------- | --------------------------------------------------------------------------------------------------- |
| `SSH_HOST`        | yes      | Droplet IP address                                                                                  |
| `SSH_USER`        | yes      | SSH user, e.g. `root`. A non-root user needs passwordless `sudo` or membership of the `docker` group. |
| `SSH_PASSWORD`    | yes      | SSH password                                                                                        |
| `SSH_PORT`        | no       | SSH port, default `22`                                                                              |
| `SSH_KNOWN_HOSTS` | no       | Output of `ssh-keyscan -p <port> <ip>`. Pins the server's host key; without it the key is trusted on first connect. |

**Variables** (all optional)

| Name                   | Default               | Purpose                               |
| ---------------------- | --------------------- | ------------------------------------- |
| `DEPLOY_PATH`          | `/opt/wheez/frontend` | Folder on the server                  |
| `HTTP_PORT`            | `80`                  | Host port mapped to the container's 80 |
| `HTTPS_PORT`           | `443`                 | Host port mapped to the container's 443 |
| `VITE_API_BASE_URL`    | empty                 | Live API origin                        |
| `VITE_USE_MOCKS`       | `true`                | Set to `false` when the API is ready   |
| `VITE_DEMO_TOOLS`      | `true`                | Demo panels on/off                     |
| `VITE_MOCK_LATENCY_MS` | `500`                 | Mock latency                           |

Changing a `VITE_*` variable takes effect on the next deploy. Use **Actions → Deploy (wheez.co) → Run workflow** to redeploy without a new commit.

### Server requirements

- Ubuntu or Debian droplet with SSH password login enabled for the deploy user.
- Ports 80 and 443 free (nothing else, such as a host nginx, bound to them), or set `HTTP_PORT`/`HTTPS_PORT` to other ports.
- Firewall open for those ports. With `ufw`: `ufw allow 80,443/tcp`. Also check the DigitalOcean cloud firewall if you use one.
- Outbound internet on the first deploy, to install Docker from `get.docker.com`.

Once the server is up, the files on it are:

```
/opt/wheez/frontend/
├── docker-compose.yml
├── remote-deploy.sh
├── .env            # WEB_IMAGE=wheez-frontend:<sha>, ports (written by each deploy)
└── certs/          # optional origin.pem + origin.key for HTTPS
```

**Moving to SSH keys later:** swap `sshpass -e ssh`/`scp` in `deploy-dev.yml` for key-based auth (e.g. write a `SSH_PRIVATE_KEY` secret to `~/.ssh/id_ed25519`), then disable password login on the server.

---

## Cloudflare

1. **DNS:** add an `A` record with name `@` (the root, `wheez.co`), IPv4 set to the droplet IP, proxy status **Proxied** (orange cloud). Optionally add the same record for `www`.
2. **SSL/TLS mode**, either:
   - **Flexible:** works immediately. Visitors use HTTPS to Cloudflare, and Cloudflare reaches the server over HTTP on port 80.
   - **Full (strict)** (recommended):
     1. In Cloudflare, go to **SSL/TLS → Origin Server → Create certificate** for `wheez.co` and `*.wheez.co` (the default).
     2. On the server, save the certificate as `/opt/wheez/frontend/certs/origin.pem` and the private key as `/opt/wheez/frontend/certs/origin.key`.
     3. Run `docker restart wheez-frontend` (or redeploy). The logs should show `wheez: HTTPS enabled on :443`.
     4. Switch Cloudflare to **Full (strict)**.
3. Optional: turn on **Always Use HTTPS** under SSL/TLS → Edge Certificates.

HTML responses are sent with `Cache-Control: no-cache`, so Cloudflare does not serve stale pages after a deploy. You don't need to purge the cache.

---

## Rollback and operations

All commands run on the server, in `/opt/wheez/frontend`.

```bash
docker ps                                   # container status (should be "healthy")
docker logs -f wheez-frontend               # nginx logs
docker images wheez-frontend                # available versions (tag = git SHA)

# Roll back to a previous version
sed -i 's|^WEB_IMAGE=.*|WEB_IMAGE=wheez-frontend:<sha>|' .env
docker compose up -d

# Restart (e.g. after adding certificates)
docker restart wheez-frontend
```

To roll back from GitHub instead, re-run the deploy workflow on an older commit, or revert the commit on `main`.

---

## Troubleshooting

| Problem                                              | Check                                                                                                        |
| ---------------------------------------------------- | ------------------------------------------------------------------------------------------------------------ |
| Deploy fails at "Check deploy secrets"               | `SSH_HOST`, `SSH_USER` and `SSH_PASSWORD` are set under Actions secrets                                       |
| `Permission denied` on SSH                           | Password login is enabled on the server (`PasswordAuthentication yes` in `sshd_config`) and the user/password are correct |
| `Host key verification failed`                       | The server was rebuilt and `SSH_KNOWN_HOSTS` is stale. Update or remove the secret.                           |
| Docker install hangs or fails                        | The SSH user needs root or passwordless sudo                                                                  |
| `port is already allocated`                          | Something else uses port 80/443 (`ss -ltnp`). Stop it, or set `HTTP_PORT`/`HTTPS_PORT`.                       |
| Container not healthy                                | `docker logs wheez-frontend`, often an invalid certificate in `certs/`                                        |
| Cloudflare 521/522                                   | Firewall blocks 80/443, or the container is down                                                              |
| Cloudflare 525/526                                   | SSL mode is Full or Full (strict) but no valid origin certificate is mounted                                  |
| Page loads but shows "We couldn't load this page"    | The bootstrap call failed. In live mode, check `VITE_API_BASE_URL`, CORS and the endpoint in `docs/api/`.      |
| Signed out right after signing in (live API)         | Some call returned `401` for a non-auth reason. Return `422` for validation errors.                           |
| Changes to a `VITE_*` variable have no effect        | They are build-time values. Redeploy.                                                                         |

---

## Known gaps

- **Website:** address suggestions on the vendor application's location step are hard-coded, with no geocoding API yet.
- **Website:** the "already applied" phone check and the CAC duplicate check run on the server when the form is submitted. The design checked them earlier, on the client.
- **Admin:** banner images are sent as data URLs. The live API needs an upload endpoint that returns a URL.
- **Customer app:** order-tracking progress, item-issue countdowns and the review timer are simulated on the client. With the live API they should be driven by order status from the backend, via polling or push.
- **Customer ↔ admin:** the `localStorage` bridge only links the two apps inside one browser. It is a demo link from the design.
