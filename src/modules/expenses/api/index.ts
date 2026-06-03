import { env } from '@config/env';
import type { ExpenseRepository } from './ExpenseRepository';
import { LocalExpenseRepository } from './LocalExpenseRepository';
import { ApiExpenseRepository } from './ApiExpenseRepository';

/**
 * Single place that decides which storage backend the expenses module uses.
 * Driven by env config so you can flip from localStorage to a real API without
 * touching any component:
 *
 *   VITE_DATA_SOURCE=local   (default)
 *   VITE_DATA_SOURCE=api  + VITE_API_BASE_URL=https://...
 */
function createRepository(): ExpenseRepository {
  if (env.dataSource === 'api') {
    if (!env.apiBaseUrl) {
      throw new Error(
        'VITE_DATA_SOURCE=api requires VITE_API_BASE_URL to be set.',
      );
    }
    return new ApiExpenseRepository(env.apiBaseUrl);
  }
  return new LocalExpenseRepository();
}

export const expenseRepository: ExpenseRepository = createRepository();

export type { ExpenseRepository } from './ExpenseRepository';
