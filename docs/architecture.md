# Architecture

## Stack overview

```mermaid
flowchart TB
  subgraph client [Client]
    Zustand[Zustand stores]
    Query[TanStack Query]
    AuthClient[Better Auth client]
  end
  subgraph server [Server]
    RSC[Server Components]
    AuthAPI["/api/auth/*"]
    BetterAuth[Better Auth + Drizzle]
    SQLite[(SQLite / Postgres)]
  end
  AuthClient --> AuthAPI
  AuthAPI --> BetterAuth
  BetterAuth --> SQLite
  Query --> RSC
  Zustand --> client
```

## State boundaries

| Layer           | Tool                         | Use for                              |
| --------------- | ---------------------------- | ------------------------------------ |
| Auth            | Better Auth                  | Sessions, sign-in/up, password reset |
| Server/API data | TanStack Query               | Fetched data, caching, mutations     |
| UI preferences  | Zustand (`useSettingsStore`) | Theme, font size, font family        |
| Loading UI      | Zustand (`useLoaderStore`)   | Global loading overlay               |

Do not store auth user in Zustand — use `authClient.useSession()`.

## Auth flow

1. User submits login form → `authClient.signIn.email()`
2. Better Auth sets HTTP-only session cookie via `/api/auth/*`
3. Middleware calls `/api/auth/get-session` (Edge-safe, no DB in middleware)
4. Protected pages require session; public routes include home and auth pages

## API client

[`src/lib/api/client.ts`](../src/lib/api/client.ts) is a minimal `fetch` wrapper for optional external REST APIs. It is not coupled to auth — pass credentials via cookies or headers as needed.

## Permissions (optional)

[`src/permissions`](../src/permissions) contains ABAC helpers. Wire user roles from Better Auth session fields when needed.

## Package manager

This project uses **pnpm**. Run `pnpm install` — do not use yarn or npm lockfiles.

## Infrastructure

Local Docker under [`infra/`](../infra/README.md): host `pnpm build:docker` (Turbopack + standalone), then a runtime-only image via `pnpm docker:pack`.

## Production checklist

- Set `BETTER_AUTH_SECRET` (32+ chars)
- Use Postgres `DATABASE_URL` instead of SQLite
- Run `pnpm db:push` or migrations on deploy
- Set `BETTER_AUTH_URL` and `NEXT_PUBLIC_APP_URL` to production domain
