# Expenses module

**Owner:** @org/expenses-team

Lets users record expenses and visualize spending.

## Surface

- Route: `/expenses`
- Public API: [`index.ts`](./index.ts) exports `expensesModule` (+ `Expense`,
  `ExpenseCategory` types).

## Internals

- `api/` — `ExpenseRepository` contract with `Local`/`Api` implementations.
  The active one is selected by `VITE_DATA_SOURCE` (see [`api/index.ts`](./api/index.ts)).
  All methods are async so swapping to a real backend needs no UI changes.
- `context/` + `hooks/` — `ExpensesProvider` / `useExpenses` store, scoped to
  the module (mounted in `pages/ExpensesPage.tsx`).
- `components/` — form, list, summary cards, category chart, dashboard.
- `utils/categories.ts` — category list + colors.

## Backend wiring

```bash
VITE_DATA_SOURCE=api
VITE_API_BASE_URL=https://your-api.example.com/api
```

Expected endpoints: `GET/POST /expenses`, `PATCH/DELETE /expenses/:id`.
