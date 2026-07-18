# Business OS

Professional multi-tenant business management SaaS platform.

## Overview

Business OS is a comprehensive business management platform designed for various business categories including service businesses, agencies, retail, construction, education, manufacturing, and more. It provides CRM, invoicing, payments, project management, task tracking, and team collaboration in a single unified application.

## Technology Stack

- **Framework:** Next.js 16 (App Router)
- **Language:** TypeScript (strict mode)
- **Styling:** Tailwind CSS v4
- **UI Components:** Custom shadcn-inspired component library
- **Database:** Supabase (PostgreSQL)
- **Authentication:** Supabase Auth
- **Forms:** React Hook Form + Zod
- **Charts:** Recharts
- **3D:** React Three Fiber + Drei (lazy-loaded)
- **Icons:** Lucide React

## Getting Started

### Prerequisites

- Node.js 20+
- npm 10+
- Supabase account (or use demo mode)

### Installation

```bash
# Clone the repository
git clone <repo-url>
cd Business-app

# Install dependencies
npm install

# Copy environment variables
cp .env.example .env.local

# Edit .env.local with your Supabase credentials
# Or set NEXT_PUBLIC_DEMO_MODE=true for demo mode
```

### Development

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

### Database Setup

1. Create a Supabase project
2. Run the migration file `supabase/migrations/001_initial_schema.sql` in the Supabase SQL Editor
3. Update `.env.local` with your Supabase URL and keys

### Building for Production

```bash
npm run build
npm start
```

## Project Structure

```
src/
├── app/                    # Next.js App Router pages
│   ├── (auth)/            # Auth pages (login, register)
│   ├── (public)/          # Public pages (features, pricing)
│   ├── app/               # Authenticated app pages
│   └── layout.tsx         # Root layout
├── components/
│   ├── ui/                # Base UI components
│   ├── layout/            # Layout components (sidebar, topbar)
│   ├── charts/            # Chart components
│   └── 3d/                # 3D components (lazy-loaded)
├── lib/                   # Utilities and libraries
├── types/                 # TypeScript type definitions
├── config/                # Application configuration
└── hooks/                 # Custom React hooks

supabase/
├── migrations/            # Database migration files
└── seed/                  # Seed data
```

## Features

- **Multi-tenant architecture** with Row Level Security
- **12 business categories** with personalized workflows
- **CRM** — Lead management with pipeline stages
- **Invoicing** — Quotations, invoices, GST support
- **Payments** — Payment recording and tracking
- **Projects** — Project management with milestones
- **Tasks** — Task management and calendar
- **Reports** — Revenue, expenses, and analytics
- **Team** — Role-based access control
- **Files** — Secure document management

## Demo Mode

Set `NEXT_PUBLIC_DEMO_MODE=true` to run without Supabase. The demo includes pre-populated sample data for all modules.

## Security

See [SECURITY.md](./SECURITY.md) for security details.

## Architecture

See [ARCHITECTURE.md](./ARCHITECTURE.md) for architecture details.

## License

Proprietary — All rights reserved.
