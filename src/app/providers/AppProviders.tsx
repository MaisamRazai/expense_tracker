import type { ReactNode } from 'react';
import { ThemeProvider } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';
import { theme } from '@theme/theme';
import { AuthProvider } from '@modules/auth';

/**
 * Global providers that wrap the whole app. Add cross-cutting providers here
 * (e.g. a query client, i18n) so individual modules don't have to.
 */
export function AppProviders({ children }: { children: ReactNode }) {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <AuthProvider>{children}</AuthProvider>
    </ThemeProvider>
  );
}
