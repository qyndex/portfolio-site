# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

Portfolio Site — Personal developer portfolio with dynamic projects, profile settings, contact form, and admin dashboard. Backed by Supabase for database, auth, and RLS.

Built with Vite, React 19, TypeScript 5.9, Tailwind CSS, Framer Motion, and Supabase.

## Commands

```bash
npm install              # Install dependencies
npm run dev              # Start dev server (http://localhost:5173)
npm run build            # Production build (tsc + vite build)
npm run preview          # Preview production build
npx tsc --noEmit         # Type check
npm run lint             # ESLint
npm run test             # Vitest unit tests (run once)
npm run test:watch       # Vitest in watch mode
npm run test:coverage    # Vitest with v8 coverage report
npm run test:e2e         # Playwright E2E tests (requires dev server or webServer config)
npx playwright install   # Install Playwright browsers (first-time setup)
npx supabase start       # Start local Supabase (PostgreSQL, Auth, Storage)
npx supabase db reset    # Reset DB and apply migrations + seed data
npx supabase stop        # Stop local Supabase
```

## Architecture

- `src/` — Application source code
- `src/components/` — React components (Hero, Projects, Contact)
- `src/components/__tests__/` — Vitest unit tests for components
- `src/pages/` — Page-level components (Admin)
- `src/lib/` — Utilities (supabase client, i18n)
- `src/types/` — TypeScript type definitions (database row types)
- `src/locales/` — JSON translation files (en.json)
- `src/test/setup.ts` — Vitest setup (jest-dom matchers)
- `public/` — Static assets
- `e2e/` — Playwright end-to-end tests
- `supabase/migrations/` — SQL migration files
- `supabase/seed.sql` — Development seed data

## Database Schema (Supabase / PostgreSQL)

Three tables in `public` schema:

- **projects** — portfolio entries (title, description, image_url, tech_stack[], live_url, github_url, featured, sort_order)
- **contact_submissions** — messages from the public contact form (name, email, message, status)
- **profile_settings** — owner profile info (name, bio, title, avatar_url, social links)

### RLS Policies

- `projects` and `profile_settings`: readable by everyone (public portfolio), writable by authenticated users
- `contact_submissions`: insertable by anyone (public form), readable/updatable only by authenticated users

## Routing

- `/` — Public portfolio page (Hero + Projects + Contact)
- `/admin` — Admin dashboard (login required) — view and manage contact submissions

## Testing

### Unit tests (Vitest + React Testing Library)

- Config: `vitest.config.ts` — jsdom environment, globals enabled
- Setup: `src/test/setup.ts` imports `@testing-library/jest-dom`
- Tests live alongside components in `src/components/__tests__/`
- framer-motion is mocked in unit tests so animations render as plain DOM elements
- Supabase client is mocked in unit tests — never hit a real database

### E2E tests (Playwright)

- Config: `playwright.config.ts` — baseURL `http://localhost:5173`
- Tests live in `e2e/`
- `webServer` block auto-starts `npm run dev` when running `npm run test:e2e`

## Environment Variables

Copy `.env.example` to `.env.local`:

- `VITE_SUPABASE_URL` — Supabase project URL (local: `http://localhost:54321`)
- `VITE_SUPABASE_ANON_KEY` — Supabase anon/public key

## Rules

- TypeScript strict mode — no `any` types
- Tailwind CSS for styling — no custom CSS files
- ARIA labels on all interactive elements
- Error + loading states on all data-fetching components
- 80%+ unit test coverage on components
- framer-motion must be mocked in Vitest tests (uses browser APIs unavailable in jsdom)
- Supabase client must be mocked in unit tests
- All database access goes through the Supabase client (`src/lib/supabase.ts`)
- Form validation on the client side before submitting to Supabase
