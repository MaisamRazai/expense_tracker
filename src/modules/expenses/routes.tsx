import type { RouteObject } from 'react-router-dom';
import ExpensesPage from './pages/ExpensesPage';

/** Routes contributed by the expenses module (mounted under the app layout). */
export const expensesRoutes: RouteObject[] = [
  { path: 'expenses', element: <ExpensesPage /> },
];
