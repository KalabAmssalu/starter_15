# Next.js Frontend Starter

A frontend-only Next.js 15 boilerplate with Better Auth client, Zustand, TanStack Query, and pnpm. Designed to pair with an external NestJS (or any REST) backend.

Requires **Node.js 22+** and **pnpm 9+**.

## Features

- **Next.js 15** — App Router, Turbopack dev, standalone Docker output
- **Better Auth client** — Sign-in/up against your NestJS API (`NEXT_PUBLIC_API_URL`)
- **Zustand** — Lightweight client state for UI preferences and loaders
- **TanStack Query** — API data caching and mutations
- **next-intl** — Locale routing (`en`, `am`)
- **shadcn/ui** — Accessible components with Tailwind CSS 4
- **pnpm** — Fast, disk-efficient package manager
- **TypeScript** — Strict config with `@t3-oss/env-nextjs` validation
- **Optional Sentry / GA / Clarity** — env-gated observability and analytics

## Getting started

```bash
cp .env.example .env
pnpm install
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000). Point `NEXT_PUBLIC_API_URL` at your NestJS backend (default `http://localhost:3001`).

### Environment variables

| Variable                 | Description                                            |
| ------------------------ | ------------------------------------------------------ |
| `NEXT_PUBLIC_URL`        | Next.js frontend URL, e.g. `http://localhost:3000`     |
| `NEXT_PUBLIC_APP_URL`    | Public app URL (used as fallback)                      |
| `NEXT_PUBLIC_API_URL`    | NestJS backend URL, e.g. `http://localhost:3001`       |
| `NEXT_PUBLIC_SENTRY_DSN` | Optional Sentry DSN (enables instrumentation)          |
| `NEXT_PUBLIC_GA_ID`      | Optional Google Analytics measurement ID               |
| `NEXT_PUBLIC_CLARITY_ID` | Optional Microsoft Clarity project ID                  |
| `NEXT_PUBLIC_USE_MOCK_*` | Dev-only mock flags (ignored in production builds)     |
| `NEXT_PUBLIC_DEV_ADMIN`  | Dev-only ABAC elevation (ignored in production builds) |

## Scripts

| Script              | Description                             |
| ------------------- | --------------------------------------- |
| `pnpm dev`          | Dev server (Turbopack)                  |
| `pnpm build`        | Production build                        |
| `pnpm build:docker` | Standalone build for Docker (Turbopack) |
| `pnpm docker:up`    | Build + pack + run container            |
| `pnpm start`        | Production server                       |
| `pnpm lint`         | ESLint                                  |
| `pnpm test`         | Jest unit tests                         |
| `pnpm test:e2e`     | Playwright e2e                          |
| `pnpm test-all`     | Types, format, lint, test, build        |
| `pnpm analyze`      | Bundle analyzer (cross-platform)        |

## Project structure

```
src/
├── app/[locale]/auth/              # Login, sign-up, forgot-password
├── app/[locale]/admin/groups/      # Groups admin routes
├── features/admin/features/groups/ # Reference feature module
├── components/auth/                # Auth form client islands
├── lib/                            # Auth client, API client, routes
├── stores/                         # Zustand (settings, loaders)
└── providers/                      # App provider tree

infra/                              # Local Docker (runtime-only image)
docs/                               # Architecture & module standards
instrumentation.ts                  # Env-gated Sentry (server/edge)
src/instrumentation-client.ts       # Env-gated Sentry (browser)
```

## State management

| Concern        | Tool                              |
| -------------- | --------------------------------- |
| Auth session   | Better Auth client (`useSession`) |
| API data       | TanStack Query                    |
| Theme, fonts   | Zustand + `next-themes`           |
| Global loading | Zustand loader store              |

See [docs/architecture.md](docs/architecture.md).

## Auth routes

Public (no session fetch in middleware):

- `/{locale}` — Home
- `/{locale}/auth/sign-up`, `/auth/forgot-password`

Login still checks session so signed-in users redirect home. Protected routes (admin and other non-public paths) redirect to `/{locale}/auth/login`. Session checks call your NestJS backend at `{NEXT_PUBLIC_API_URL}/api/auth/get-session`.

## Docker (local)

Vercel-style: **build on the host**, **ship a minimal runtime image** (~seconds).

```bash
pnpm docker:up    # build:docker → docker:pack → compose up
pnpm docker:down
pnpm docker:logs
```

Healthcheck uses `/robots.txt` (200). See [`infra/README.md`](infra/README.md).
