import type { Expense, NewExpense, ExpenseUpdate } from '../types';

/**
 * Storage-agnostic contract for reading and writing expenses.
 *
 * Every method is async (returns a Promise) on purpose: the module is built
 * against this interface today using a localStorage implementation, but the
 * same signatures map cleanly onto a REST/GraphQL backend later. Swapping the
 * implementation (see ./index.ts) requires no changes in the UI layer.
 */
export interface ExpenseRepository {
  list(): Promise<Expense[]>;
  create(input: NewExpense): Promise<Expense>;
  update(id: string, changes: ExpenseUpdate): Promise<Expense>;
  remove(id: string): Promise<void>;
}
