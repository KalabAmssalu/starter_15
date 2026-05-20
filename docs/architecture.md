# Architecture

## Stack overview

```mermaid
flowchart TB
  subgraph frontend [Next.js Frontend]
    Zustand[Zustand stores]
    Query[TanStack Query]
    AuthClient[Better Auth client]
  end
  subgraph backend [NestJS Backend]
    AuthAPI["/api/auth/*"]
    RestAPI["/api/*"]
  end
  AuthClient --> AuthAPI
  Query --> RestAPI
  Zustand --> frontend
```

This project is **frontend-only**. All auth, data, and business logic live in the NestJS backend. Next.js serves UI, client-side state, and static assets.

## State boundaries

| Layer           | Tool                         | Use for                              |
| --------------- | ---------------------------- | ------------------------------------ |
| Auth            | Better Auth client           | Sessions, sign-in/up, password reset |
| Server/API data | TanStack Query               | Fetched data, caching, mutations     |
| UI preferences  | Zustand (`useSettingsStore`) | Theme, font size, font family        |
| Loading UI      | Zustand (`useLoaderStore`)   | Global loading overlay               |

Do not store auth user in Zustand — use `authClient.useSession()`.

## Middleware flow

1. `next-intl` middleware runs first (locale prefix / redirect).
2. Locale **redirects** (307/308 without locale → with locale) return immediately.
3. **Auth** runs on the same request: admin paths and non-public routes require a session from `{NEXT_PUBLIC_API_URL}/api/auth/get-session`.
4. Unauthenticated users redirect to `/{locale}/auth/login`.

See [`src/middleware.ts`](../src/middleware.ts) and [`src/middlewares/auth.ts`](../src/middlewares/auth.ts).

## Server session

[`getServerSession()`](../src/lib/auth/server-session.ts) fetches the session in RSC (admin layout) using request cookies. This is defense in depth alongside edge middleware.

Admin routes use `export const dynamic = "force-dynamic"` because the shell depends on cookie-bound session data.

## Auth flow

1. User submits login form → `authClient.signIn.email()`
2. NestJS Better Auth sets HTTP-only session cookie via `{NEXT_PUBLIC_API_URL}/api/auth/*`
3. Middleware calls `{NEXT_PUBLIC_API_URL}/api/auth/get-session` (Edge-safe fetch to backend)
4. Protected pages require session; public routes include home and auth pages

### Session user shape (ABAC)

Map roles from Better Auth `session.user`:

- `user.role` (string), and/or
- `user.roles` (string array)

For local dev without Nest roles, set `NEXT_PUBLIC_DEV_ADMIN=true` to treat the user as `admin` in client ABAC only.

## API client

[`src/lib/api/client.ts`](../src/lib/api/client.ts) targets `NEXT_PUBLIC_API_URL` with `credentials: "include"`. Errors throw [`ApiError`](../src/lib/api/errors.ts) with status, message, and optional field errors.

### Mock groups

Set `NEXT_PUBLIC_USE_MOCK_GROUPS=true` to use in-memory group data. When unset, API failures surface as errors (no silent dev fallback).

## Permissions (client ABAC)

[`src/permissions`](../src/permissions) evaluates policies client-side for **UI gating only** (hide nav, buttons). NestJS must enforce authorization on every API route.

Policies for admin components live in [`admin-components.json`](../src/permissions/abac/policies/admin-components.json). Component names include `groups-list`, `groups-create`, `groups-delete`, `users-list`, etc.

## Caching strategy

| Area               | Strategy                                       |
| ------------------ | ---------------------------------------------- |
| Locale marketing   | Static where possible (`generateStaticParams`) |
| Admin shell        | `force-dynamic` (session cookies)              |
| Groups list/detail | Client TanStack Query (`staleTime: 60s`)       |

## Package manager

This project uses **pnpm**. Run `pnpm install` — do not use yarn or npm lockfiles.

## Infrastructure

Local Docker under [`infra/`](../infra/README.md): host `pnpm build:docker` (Turbopack + standalone), then a runtime-only image via `pnpm docker:pack`.

## Production checklist

- Set `NEXT_PUBLIC_API_URL` to your NestJS production domain
- Set `NEXT_PUBLIC_APP_URL` and `NEXT_PUBLIC_URL` to your Next.js frontend domain
- Configure CORS and trusted origins on the NestJS backend for the frontend origin
- Optional: `NEXT_PUBLIC_SENTRY_DSN` for error reporting (wire in [`error-reporting.ts`](../src/lib/error-reporting.ts))
