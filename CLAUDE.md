# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
pnpm dev          # Start dev server (Vite)
pnpm build        # Type-check (tsc) then build (vite build)
pnpm preview      # Preview production build
pnpm lint         # Run ESLint
```

Package manager is **pnpm** (enforced). Git hooks (Lefthook) run Prettier on pre-commit and a full build on pre-push.

## Architecture

This is a React 19 + TypeScript SPA following the **Bulletproof React** architecture. It serves two user roles: **ADMINISTRATOR** (dashboard) and **STUDENT** (student portal).

### Folder conventions

- `src/features/<domain>/` — Self-contained feature modules. Each has `api/`, `components/`, optionally `stores/`. Export via `index.ts`.
- `src/app/routes/` — Route components only (thin wrappers); organized as `app/`, `auth/`, `student/`, `landing/`, `documents/`.
- `src/components/` — Shared UI (layouts, form inputs, error boundaries, Shadcn/UI wrappers).
- `src/lib/` — Core utilities: `api-client.ts` (Axios instance), `auth.tsx` (auth logic + protected routes), `authorization.tsx` (RBAC).
- `src/config/paths.ts` — **All route paths are centralized here.** Always reference this file instead of hardcoding strings.
- `src/types/api.ts` — Canonical entity types (User, Student, ChatSession, Message, Note, etc.).

### ESLint import restriction

Features **cannot** import from other features, `app/`, or `lib/` directly. Violations are lint errors. Cross-feature dependencies must go through `components/` or shared `hooks/`.

File and folder naming convention: **kebab-case**.

### Routing

React Router v7 (declarative). All routes are lazy-loaded in `src/app/router.tsx`. Protected routes:
- `ProtectedRoute` — requires `Role.ADMINISTRATOR`
- `StudentProtectedRoute` — requires `Role.STUDENT` + active subscription

### State management

| Layer | Tool | Where |
|---|---|---|
| Server state | React Query (TanStack) | All feature `api/` hooks |
| Auth state | react-query-auth | `src/lib/auth.tsx` |
| Client state | Zustand | Only `chats` feature |
| UI state | React local state | Component-level |

React Query is configured with 1-minute stale time, no refetch on window focus (`src/lib/react-query.ts`).

### API layer

`src/lib/api-client.ts` — Axios instance with:
- Request interceptor: attaches `Authorization: Bearer {token}` header
- Response interceptor: unwraps `{ message, data }` envelope, shows error toasts automatically (suppressed for auth/login endpoints), clears token on 401

Environment variables are typed and accessed through `src/config/env.ts`.

### Forms

Always use **React Hook Form** + **Zod** + Shadcn `Form` components. Zod error messages are in **Brazilian Portuguese**.

### UI components

- Base components: Shadcn/UI (Radix UI primitives) in `src/components/ui/`
- Icons: `hugeicons-react`
- Toasts: Sonner (`toast.*`)
- Modals: ebay Nice Modal React (`NiceModal.show(...)`)
- Charts: Recharts
- Rich text: Tiptap

### Theme

Light/dark mode via Next Themes + TailwindCSS CSS variables. Theme toggle lives in `src/components/theme/`.
