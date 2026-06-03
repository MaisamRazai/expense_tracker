/**
 * Typed, centralized access to build-time environment configuration.
 * Read config from here rather than touching `import.meta.env` directly, so
 * every consumer sees the same defaults and validation.
 */
export const env = {
  dataSource: (import.meta.env.VITE_DATA_SOURCE ?? 'local') as 'local' | 'api',
  apiBaseUrl: import.meta.env.VITE_API_BASE_URL ?? '',
} as const;
