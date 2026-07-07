# VŒID Site

`site/` is the active VŒID product app.

It contains:

- public marketing pages
- docs pages
- custom auth UI
- Supabase-backed sessions and workspace setup
- first-pass platform routes for the builder and operator rooms

## Stack

- `Next.js` App Router
- `Tailwind CSS v4`
- `TypeScript`
- `Supabase Auth + Postgres`
- `ESLint`

## Product model

VŒID is one product with one workspace truth.

- `builder` and `operator` are product rooms, not separate account types
- roles are a later permissions layer if the workspace needs them
- the current dashboard direction is being reset around a builder-first grammar

## Local development

Run the app from `site/`:

```bash
npm install
npm run dev
```

Run the route worker from the repository root in a second terminal:

```bash
cd worker/route-worker
go run .
```

Preview target:

- `http://127.0.0.1:3000`

Always reuse `3000` and clear older listeners before starting a new preview.

## Environment

Copy `.env.example` to `.env.local` and provide:

- `NEXT_PUBLIC_SUPABASE_URL`
- `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`
- `ROUTE_WORKER_URL` defaults locally to `http://127.0.0.1:8787`

## Auth and workspace setup

Supabase setup notes live in:

- [`../supabase-auth-setup.md`](C:/Users/USER/Desktop/React-pro/VOID/supabase-auth-setup.md)

Supabase SQL migrations live in:

- [`../supabase/migrations/0001_workspace_auth.sql`](C:/Users/USER/Desktop/React-pro/VOID/supabase/migrations/0001_workspace_auth.sql)
- [`../supabase/migrations/0002_workspace_creator_select.sql`](C:/Users/USER/Desktop/React-pro/VOID/supabase/migrations/0002_workspace_creator_select.sql)
- [`../supabase/migrations/0003_fix_workspace_policy_recursion.sql`](C:/Users/USER/Desktop/React-pro/VOID/supabase/migrations/0003_fix_workspace_policy_recursion.sql)

## Near-term architecture

- Keep `Next.js` as the product shell and BFF layer
- Keep Supabase for auth, sessions, workspace data, and policies
- Introduce `Go` only when the route engine and operational logic become real

## Current priority

1. Keep the public and auth pages polished.
2. Rebuild the builder dashboard from scratch.
3. Derive the operator room from that system.
4. Expand the docs into a real API and product-proof surface.
"# void" 
