export type ExpenseCategory =
  | 'Food'
  | 'Transport'
  | 'Housing'
  | 'Utilities'
  | 'Entertainment'
  | 'Health'
  | 'Shopping'
  | 'Other';

export interface Expense {
  id: string;
  /** Short human-readable label, e.g. "Groceries". */
  description: string;
  /** Positive amount in the app's single currency. */
  amount: number;
  category: ExpenseCategory;
  /** ISO date string (YYYY-MM-DD). */
  date: string;
  /** ISO timestamp of creation. */
  createdAt: string;
}

/** Shape used when creating an expense; the store assigns id/createdAt. */
export type NewExpense = Omit<Expense, 'id' | 'createdAt'>;

/** Shape used for partial updates. */
export type ExpenseUpdate = Partial<NewExpense>;
