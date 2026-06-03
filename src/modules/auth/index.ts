/**
 * Public API of the auth module.
 *
 * Auth is cross-cutting rather than a navigable feature, so it is NOT in the
 * module registry. Instead the shell wires it up directly: AuthProvider wraps
 * the app, ProtectedRoute guards the authenticated area, and LoginPage is
 * mounted at /login.
 */
export { AuthProvider } from './context/AuthContext';
export type { AuthUser, AuthContextValue } from './context/AuthContext';
export { useAuth } from './hooks/useAuth';
export { default as ProtectedRoute } from './components/ProtectedRoute';
export { default as LoginPage } from './pages/LoginPage';
