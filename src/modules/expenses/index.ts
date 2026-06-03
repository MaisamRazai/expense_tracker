import ReceiptLongIcon from '@mui/icons-material/ReceiptLong';
import type { AppModule } from '@shared/types';
import { expensesRoutes } from './routes';

/**
 * Public API of the expenses module. The app shell consumes ONLY this object;
 * everything else under ./ is private to the team that owns this module.
 */
export const expensesModule: AppModule = {
  id: 'expenses',
  routes: expensesRoutes,
  nav: [{ labelKey: 'nav.expenses', path: '/expenses', icon: ReceiptLongIcon }],
};

// Re-export types other modules legitimately need (kept intentionally small).
export type { Expense, ExpenseCategory } from './types';
