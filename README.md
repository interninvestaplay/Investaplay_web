# Investaplay Studios

Official static web application for **Investaplay Studios** — showcasing software engineering services, client portfolio work, and PlayzyFox mobile games (**LudoLion**, **QuizzyFox**, and **RummyBee**).

Built with **Next.js 15 (App Router)**, **React 19**, **TypeScript**, and **Tailwind CSS 4**, configured for static export (`output: 'export'`) into `frontend/out/`.

---

## Architecture & Stack

- **Framework**: Next.js 15.5 (`output: 'export'`, `trailingSlash: true`, `images: { unoptimized: true }`)
- **UI & Graphics**: React 19, Tailwind CSS 4, Lucide icons, SVG and CSS animations
- Forms use native HTML validation. Rich text uses `sanitize-html` and admin charts use `recharts`.
- **Container Runtime**: Node.js 22 (build stage) → Nginx Alpine (`frontend/Dockerfile`)
- **CI**: GitHub Actions (`.github/workflows/ci.yml`) running `npm ci`, `npm test`, `npm run lint`, `npm run typecheck`, and `npm run build` on Node.js 22

---

## Repository Structure

```text
.
├── .github/workflows/ci.yml   # Automated lint, typecheck, test, and build workflow
├── compose.yaml               # Local/production Nginx container on 127.0.0.1:3000
└── frontend/
    ├── app/                   # App Router pages, layouts, metadata, robots.ts, sitemap.ts
    │   ├── (public)/          # Public site routes (/, /[section], /[section]/[slug])
    │   └── admin/             # Static admin demo workspace (/admin, /admin/preview/[id])
    ├── components/            # UI sections, 3D scenes, forms, navigation, and product panels
    ├── lib/                   # Content catalog, adapters, demo APIs, and product data
    ├── public/                # Static assets (WebP team/work media, icons, wordmark)
    ├── tests/                 # Node test runner unit tests (tsx --test)
    ├── Dockerfile             # Multi-stage build -> nginx:alpine
    ├── next.config.ts         # Static export configuration
    └── preview.cjs            # Local HTTP server for previewing frontend/out/
```

---

## Requirements

- **Node.js** 22 or newer and **npm**
- **Docker** & **Docker Compose** (optional, for containerized preview/hosting)

---

## Local Development

```powershell
cd frontend
npm ci
npm run dev
```

Open `http://localhost:3000`.

### Previewing the Production Static Export

```powershell
cd frontend
npm run build
npm start
```

This exports the static site to `frontend/out/` and serves it via `frontend/preview.cjs` at `http://127.0.0.1:3000`.

---

## Environment Configuration

No runtime environment variables are required. Production SEO uses the first valid HTTPS domain from `PRODUCTION_SITE_URL`, `NEXT_PUBLIC_SITE_URL` or `SITE_URL` at build time. Local addresses and IPs are skipped. The fallback is `https://investaplay.com`.

Copy `frontend/.env.example` to `frontend/.env` and set your production origin before building:

```env
SITE_URL=https://investaplay.com
```

---

## Content and forms

Edit services, projects, games, FAQs, articles and studio terms in `frontend/lib/catalog.ts`. Player policies including the original privacy policy live in `frontend/lib/player-pages.json`. Rebuild and deploy after edits or when a scheduled publication becomes due. Static exports include published entries at build time. Keep confidential drafts outside the client bundle.

Public forms prepare email drafts for visitors to review and send. The assistant uses local FAQ replies. Admin source is retained for future integration and has no public route.

---

## Production Deployment

### Option 1: Static Hosting / CDN (Recommended)

1. Set `PRODUCTION_SITE_URL` to your canonical HTTPS origin.
2. Build the static bundle:
   ```bash
   cd frontend
   npm ci
   npm run build
   ```
3. Deploy the generated `frontend/out/` directory to any static host or CDN (Nginx, Caddy, Cloudflare Pages, S3 + CloudFront, etc.) with **directory indexes enabled** (`index.html` resolution for trailing-slash routes).

### Option 2: Docker Compose

Build and run the Nginx container defined in `compose.yaml`:

```bash
docker compose up -d --build
```

The container serves `frontend/out/` on `127.0.0.1:3000`. For public production traffic, place a TLS-terminating reverse proxy (such as Caddy or Nginx) in front of `127.0.0.1:3000` with HTTPS and security headers configured.

---

## Verification

Run the full verification suite from `frontend/` before deploying:

```bash
cd frontend
npm run lint
npm run typecheck
npm test
npm run build
```

See [frontend/README.md](frontend/README.md) for frontend-specific quick-reference commands.
