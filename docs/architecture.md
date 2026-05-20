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

## Auth flow

1. User submits login form → `authClient.signIn.email()`
2. NestJS Better Auth sets HTTP-only session cookie via `{NEXT_PUBLIC_API_URL}/api/auth/*`
3. Middleware calls `{NEXT_PUBLIC_API_URL}/api/auth/get-session` (Edge-safe fetch to backend)
4. Protected pages require session; public routes include home and auth pages

## API client

[`src/lib/api/client.ts`](../src/lib/api/client.ts) is a minimal `fetch` wrapper that targets `NEXT_PUBLIC_API_URL`. Pass credentials via cookies or headers as needed.

## Permissions (optional)

[`src/permissions`](../src/permissions) contains ABAC helpers. Wire user roles from Better Auth session fields when needed.

## Package manager

This project uses **pnpm**. Run `pnpm install` — do not use yarn or npm lockfiles.

## Infrastructure

Local Docker under [`infra/`](../infra/README.md): host `pnpm build:docker` (Turbopack + standalone), then a runtime-only image via `pnpm docker:pack`.

## Production checklist

- Set `NEXT_PUBLIC_API_URL` to your NestJS production domain
- Set `NEXT_PUBLIC_APP_URL` and `NEXT_PUBLIC_URL` to your Next.js frontend domain
- Configure CORS and trusted origins on the NestJS backend for the frontend origin
