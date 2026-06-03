# Auth module

**Owner:** @org/platform-team

Authentication and route protection. Unlike feature modules, auth is
cross-cutting and is **not** in the module registry — it has no nav entry and
sits outside the app layout.

## Surface

- Route: `/login` (rendered outside the authenticated shell).
- Public API: [`index.ts`](./index.ts) exports `AuthProvider`, `useAuth`,
  `ProtectedRoute`, and `LoginPage`.

## How it's wired

- `AuthProvider` wraps the whole app (see `app/providers/AppProviders.tsx`).
- `ProtectedRoute` guards the `/` layout route; signed-out users are redirected
  to `/login`, preserving the attempted path.

## Backend

`login()` is currently a **mock** that validates input and persists a session
to `localStorage`. Replace its body with a real API call when the backend is
ready — the hook/provider surface stays the same.
