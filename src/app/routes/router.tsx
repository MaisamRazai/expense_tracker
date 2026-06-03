import { createBrowserRouter, Navigate } from 'react-router-dom';
import { appModules } from '@modules/registry';
import { LoginPage, ProtectedRoute } from '@modules/auth';
import AppLayout from '../layout/AppLayout';

// Every registered module's routes are mounted as children of the app layout.
const moduleRoutes = appModules.flatMap((m) => m.routes);

export const router = createBrowserRouter([
  { path: '/login', element: <LoginPage /> },
  {
    path: '/',
    element: (
      <ProtectedRoute>
        <AppLayout />
      </ProtectedRoute>
    ),
    children: [
      { index: true, element: <Navigate to="/expenses" replace /> },
      ...moduleRoutes,
      { path: '*', element: <Navigate to="/expenses" replace /> },
    ],
  },
]);
