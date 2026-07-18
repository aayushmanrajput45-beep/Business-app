# Architecture

## System Overview

Business OS follows a modern full-stack architecture using Next.js App Router with server and client components.

```
┌─────────────────────────────────────────────────┐
│                   Client Layer                   │
│  ┌──────────┐  ┌──────────┐  ┌──────────┐      │
│  │  Pages   │  │Components│  │   3D     │      │
│  │  (SSR)   │  │  (CSR)   │  │ (Lazy)   │      │
│  └──────────┘  └──────────┘  └──────────┘      │
├─────────────────────────────────────────────────┤
│                  Server Layer                    │
│  ┌──────────┐  ┌──────────┐  ┌──────────┐      │
│  │  API     │  │Middleware│  │   Auth   │      │
│  │  Routes  │  │  Guard   │  │  Check   │      │
│  └──────────┘  └──────────┘  └──────────┘      │
├─────────────────────────────────────────────────┤
│                 Database Layer                   │
│  ┌──────────┐  ┌──────────┐  ┌──────────┐      │
│  │PostgreSQL│  │   RLS    │  │ Storage  │      │
│  │(Supabase)│  │ Policies │  │  (Files) │      │
│  └──────────┘  └──────────┘  └──────────┘      │
└─────────────────────────────────────────────────┘
```

## Multi-Tenancy Model

- **Tenant isolation:** Via `business_id` on every data table
- **Database level:** Row Level Security policies
- **Application level:** Middleware checks user membership before data access
- **Storage level:** Files scoped by business_id in storage paths

## Data Flow

1. User request → Middleware (auth check)
2. Page/Route Handler → Server Component or API Route
3. Server → Supabase client (with service role or user session)
4. Database → RLS validation → Data returned
5. Response → Client Component → UI render

## Component Architecture

- **Server Components:** Pages, layouts, data fetching
- **Client Components:** Interactive UI, forms, charts
- **Shared Components:** UI library, layout components

## 3D Strategy

- Lazy-loaded via `next/dynamic` with `ssr: false`
- Only used on landing page, auth pages, and empty states
- Respects `prefers-reduced-motion`
- Static fallback when WebGL unavailable
- Low-poly procedural geometry (no external models)

## Deployment

- **Platform:** Vercel (recommended) or any Node.js host
- **Database:** Supabase (managed PostgreSQL)
- **Storage:** Supabase Storage
- **CDN:** Vercel Edge Network or CloudFlare
