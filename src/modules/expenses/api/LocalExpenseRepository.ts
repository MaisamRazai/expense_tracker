import type { Expense, NewExpense, ExpenseUpdate } from '../types';
import type { ExpenseRepository } from './ExpenseRepository';

const STORAGE_KEY = 'expense-tracker.expenses.v1';

/** Generates an id, using crypto.randomUUID where available. */
function makeId(): string {
  if (typeof crypto !== 'undefined' && 'randomUUID' in crypto) {
    return crypto.randomUUID();
  }
  return `${Date.now()}-${Math.random().toString(16).slice(2)}`;
}

/**
 * localStorage-backed repository. Reads and writes the whole collection as a
 * single JSON blob — fine for a personal tracker, and intentionally hidden
 * behind the async ExpenseRepository contract.
 */
export class LocalExpenseRepository implements ExpenseRepository {
  private read(): Expense[] {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return [];
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? (parsed as Expense[]) : [];
    } catch {
      // Corrupt data shouldn't crash the app; start fresh.
      return [];
    }
  }

  private write(expenses: Expense[]): void {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(expenses));
  }

  async list(): Promise<Expense[]> {
    return this.read();
  }

  async create(input: NewExpense): Promise<Expense> {
    const expense: Expense = {
      ...input,
      id: makeId(),
      createdAt: new Date().toISOString(),
    };
    const expenses = this.read();
    expenses.push(expense);
    this.write(expenses);
    return expense;
  }

  async update(id: string, changes: ExpenseUpdate): Promise<Expense> {
    const expenses = this.read();
    const index = expenses.findIndex((e) => e.id === id);
    if (index === -1) {
      throw new Error(`Expense not found: ${id}`);
    }
    const updated = { ...expenses[index], ...changes };
    expenses[index] = updated;
    this.write(expenses);
    return updated;
  }

  async remove(id: string): Promise<void> {
    const expenses = this.read().filter((e) => e.id !== id);
    this.write(expenses);
  }
}
