# Next.js Starter Template

A frontend-first Next.js 15 boilerplate with Better Auth, Zustand, TanStack Query, and pnpm.

## Features

- **Next.js 15** — App Router, Server Components, Turbopack dev
- **Better Auth** — Email/password auth with Drizzle + SQLite (Postgres-ready)
- **Zustand** — Lightweight client state for UI preferences and loaders
- **TanStack Query** — SSR-safe server/API data caching
- **next-intl** — Locale routing (`en`, `am`)
- **shadcn/ui** — Accessible components with Tailwind CSS 4
- **pnpm** — Fast, disk-efficient package manager
- **TypeScript** — Strict config with env validation

## Getting started

```bash
cp .env.example .env
pnpm install
pnpm db:push
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000).

### Environment variables

| Variable              | Description                             |
| --------------------- | --------------------------------------- |
| `BETTER_AUTH_SECRET`  | Min 32 chars (required in production)   |
| `BETTER_AUTH_URL`     | App URL, e.g. `http://localhost:3000`   |
| `DATABASE_URL`        | SQLite: `file:./dev.db` or Postgres URL |
| `NEXT_PUBLIC_APP_URL` | Public app URL for auth client          |

### Database

```bash
pnpm db:push      # Apply schema to local SQLite
pnpm db:generate  # Generate migrations
pnpm db:studio    # Open Drizzle Studio
```

For production, switch `DATABASE_URL` to Postgres and update the Drizzle dialect in [`drizzle.config.ts`](drizzle.config.ts).

## Scripts

| Script              | Description                             |
| ------------------- | --------------------------------------- |
| `pnpm dev`          | Dev server (Turbopack)                  |
| `pnpm build`        | Production build                        |
| `pnpm build:docker` | Standalone build for Docker (Turbopack) |
| `pnpm docker:up`    | Build + pack + run container            |
| `pnpm start`        | Production server                       |
| `pnpm test`         | Jest unit tests                         |
| `pnpm test-all`     | Types, format, lint, test, build        |

## Project structure

```
src/
├── app/[locale]/auth/              # Login, sign-up, forgot-password
├── app/[locale]/admin/groups/      # Groups admin routes
├── app/api/auth/                   # Better Auth handler
├── features/admin/features/groups/ # Reference feature module
├── components/auth/                # Auth form client islands
├── db/                             # Drizzle schema + client
├── lib/                            # Auth, API client, routes
├── stores/                         # Zustand (settings, loaders)
└── providers/                      # App provider tree

infra/                              # Local Docker (runtime-only image)
docs/                               # Architecture & module standards
```

## State management

| Concern        | Tool                                |
| -------------- | ----------------------------------- |
| Auth session   | Better Auth (`useSession`, cookies) |
| API data       | TanStack Query                      |
| Theme, fonts   | Zustand + `next-themes`             |
| Global loading | Zustand loader store                |

See [docs/architecture.md](docs/architecture.md).

## Auth routes

Public (no session):

- `/{locale}` — Home
- `/{locale}/auth/login`, `/auth/sign-up`, `/auth/forgot-password`

Protected routes redirect to `/{locale}/auth/login`.

## Docker (local)

Vercel-style: **build on the host**, **ship a minimal runtime image** (~seconds).

```bash
pnpm docker:up    # build:docker → docker:pack → compose up
pnpm docker:down
pnpm docker:logs
```

See [`infra/README.md`](infra/README.md).
