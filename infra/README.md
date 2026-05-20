# Infrastructure — local Docker

Vercel-style flow: **build on the host**, **run a minimal runtime image**. No `pnpm install` or `next build` inside Docker — image builds in seconds.

## Quick start

```bash
cp .env.example .env   # configure BETTER_AUTH_*, DATABASE_URL, etc.
pnpm install
pnpm docker:up         # build + start
```

Or step by step:

```bash
pnpm build:docker      # Next.js standalone output (Turbopack)
pnpm docker:pack       # Docker image (~10–30s)
pnpm docker:run        # compose up -d
curl http://localhost:3000/api/health
```

## Layout

| File                 | Purpose                                                    |
| -------------------- | ---------------------------------------------------------- |
| `Dockerfile`         | Runtime-only (copies `.next/standalone`, static, `public`) |
| `docker-compose.yml` | Single `app` service                                       |
| `Makefile`           | `make pack`, `make up`, `make down`                        |

## Native modules (better-sqlite3)

The app build runs on your **host OS**. Linux containers need Linux-native binaries.

- **Local dev on Windows/macOS:** use `DATABASE_URL` with Postgres in Docker, or build inside WSL/Linux before `docker:pack`.
- **Production:** build on Linux CI, then `docker:pack`.

## Environment

Compose loads `../.env`. Required at runtime:

- `BETTER_AUTH_SECRET`, `BETTER_AUTH_URL`
- `DATABASE_URL` (Postgres recommended in containers)
- `NEXT_PUBLIC_APP_URL`
