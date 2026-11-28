# Frontend

Next.js 16 App Router + React 19 + TypeScript foundation.

## Commands

```bash
npm run dev
npm run typecheck
npm run lint
npm run test
npm run test:coverage
npm run build
npm run check
```

Copy `.env.example` to `.env.local` and fill in the Supabase values. Never
commit real keys.

## Structure

```txt
app/                       Routes, layouts, loading/error/not-found states
components/ui/             shadcn/ui primitives (generated source)
components/layout/         Header, footer and theme toggle
components/providers/      Client providers mounted in the root layout
features/<feature>/        Vertical slices: components, hooks, schemas, services
hooks/                     Reusable client hooks
lib/api/                   Typed fetch wrapper and API errors
lib/env/                   Public and server-only environment validation
lib/format/                Date and number formatters
lib/supabase/              Browser, server and proxy Supabase clients
stores/                    Zustand client stores
tests/                     Vitest setup and shared render helpers
types/                     Shared TypeScript types
proxy.ts                   Next.js proxy used to refresh Supabase sessions
```

## Architectural rules

- `app/` stays thin: route composition and metadata only.
- Server Components are the default. Add `"use client"` only at interactive
  boundaries.
- Feature code lives under `features/<feature>`; shared code lives under
  `components/`, `hooks/`, `lib/` or `stores/`.
- `lib/env/server.ts` is protected by `server-only` and must never be imported
  from a Client Component.
- Validate external data with Zod at the feature boundary.
