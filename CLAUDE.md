# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

Portfolio Site — Personal portfolio site with projects, skills, contact section, and smooth animations.

Built with Vite, React 19, TypeScript 5.9, and Tailwind CSS.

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
```

## Architecture

- `src/` — Application source code
- `src/components/` — Reusable React components
- `src/components/__tests__/` — Vitest unit tests for components
- `src/test/setup.ts` — Vitest setup (jest-dom matchers)
- `src/lib/` — Utilities and helpers (i18n translation loader)
- `src/locales/` — JSON translation files (en.json)
- `public/` — Static assets
- `e2e/` — Playwright end-to-end tests

## Testing

### Unit tests (Vitest + React Testing Library)

- Config: `vitest.config.ts` — jsdom environment, globals enabled
- Setup: `src/test/setup.ts` imports `@testing-library/jest-dom`
- Tests live alongside components in `src/components/__tests__/`
- framer-motion is mocked in unit tests so animations render as plain DOM elements

### E2E tests (Playwright)

- Config: `playwright.config.ts` — baseURL `http://localhost:5173`
- Tests live in `e2e/`
- `webServer` block auto-starts `npm run dev` when running `npm run test:e2e`
- Key spec: `e2e/home.spec.ts` — validates hero, projects, and contact sections

## Rules

- TypeScript strict mode — no `any` types
- Radix UI + Tailwind CSS for styling — no custom CSS files
- ARIA labels on all interactive elements
- Error + loading states on all data-fetching components
- 80%+ unit test coverage on components
- framer-motion must be mocked in Vitest tests (uses browser APIs unavailable in jsdom)
