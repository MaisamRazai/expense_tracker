# Expense Tracker

A React + TypeScript SaaS-style frontend built with Vite and Material UI,
organized as a **modular monolith** so multiple teams can own different parts
of the app independently.

## Features

- Login page with protected routes (mock auth, swappable for a real backend)
- Internationalization in English, French, and Spanish with a language switcher
- Add expenses with description, amount, category, and date
- Live summary cards (total, this month, count, average)
- Spending breakdown pie chart by category
- Search and filter the expense list
- Data persists in the browser via `localStorage` (swappable for a real API)

## Tech stack

- **React 18** + **TypeScript**
- **Vite** dev server / build
- **React Router** for module-driven routing
- **Material UI (MUI)** + **@mui/x-charts**
- **react-i18next** for localization

## Getting started

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # typecheck + production build
npm run preview  # preview the production build
```

## Architecture

The codebase is split into three layers with a strict one-way dependency rule:

```
app      ─ depends on ─▶  modules  ─ depends on ─▶  shared / config
(shell)                   (features)                (base)
```

```
src/
├── app/        # shell: providers, layout, router (platform team)
├── modules/    # feature modules — ONE TEAM PER MODULE
│   ├── registry.ts   # register a feature module here = it's live
│   ├── auth/         # login + route protection (cross-cutting, not registered)
│   ├── expenses/     # self-contained: api, components, pages, state…
│   └── settings/
├── shared/     # reusable UI library + utils + types (design-system team)
├── config/     # typed env access
└── theme/      # MUI theme
```

**Boundary rules**

- `shared` / `config` depend on nothing internal — they're the base.
- A `module` may import `@shared` and `@config` only — never another module,
  never `@app`. Cross-module needs are promoted to `@shared`.
- `app` composes modules through their public `index.ts`.

Boundaries are reinforced by [path aliases](tsconfig.json) (`@app`, `@modules`,
`@shared`, `@config`, `@theme`) and [`.github/CODEOWNERS`](.github/CODEOWNERS),
which assigns each module folder to a team for automatic review routing.

### Adding a module (the multi-team workflow)

1. Create `src/modules/<name>/index.ts` exporting an
   [`AppModule`](src/shared/types/module.ts) (`id`, `routes`, `nav`).
2. Register it in [`src/modules/registry.ts`](src/modules/registry.ts).

The shell derives routing and navigation from the registry — no other wiring.
See [src/modules/README.md](src/modules/README.md) for details.

### Reusable components

Cross-module UI lives in [`src/shared/ui`](src/shared/ui) and is imported as
`@shared/ui` (`StatCard`, `PageHeader`, `EmptyState`, `Panel`). Modules compose
these rather than re-implementing surfaces.

### Authentication

The [auth module](src/modules/auth) provides `AuthProvider`, `useAuth`,
`ProtectedRoute`, and the `/login` page. Auth is cross-cutting (no nav entry,
sits outside the app layout) so it is wired directly by the shell rather than
registered. `login()` is currently a **mock** that validates input and persists
a session to `localStorage` — replace its body with a real API call later; the
hook surface stays the same.

> Demo sign-in: any valid email + a password of 4+ characters.

### Internationalization

UI strings live in [src/shared/i18n/locales](src/shared/i18n/locales)
(`en`, `fr`, `es`). Components read them via `react-i18next`'s `useTranslation`,
and the language switcher (in the sidebar and on the login page) persists the
choice. Each module's nav contributes an i18n **key** (`nav.expenses`) rather
than a literal, so labels localize automatically.

### Swappable data layer

Each module owns its data layer. Expenses talks to a storage-agnostic
[`ExpenseRepository`](src/modules/expenses/api/ExpenseRepository.ts); every
method is async, so the same contract maps onto a real backend. Switch via env:

```bash
VITE_DATA_SOURCE=api
VITE_API_BASE_URL=https://your-api.example.com/api
```
