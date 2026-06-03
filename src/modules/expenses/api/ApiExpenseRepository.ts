import type { Expense, NewExpense, ExpenseUpdate } from '../types';
import type { ExpenseRepository } from './ExpenseRepository';

/**
 * REST-backed repository. This is a ready-to-wire stub for when the backend
 * exists: it already matches the ExpenseRepository contract, so activating it
 * is just a matter of setting VITE_DATA_SOURCE=api (see ./index.ts) and
 * pointing VITE_API_BASE_URL at the server.
 *
 * Expected endpoints:
 *   GET    /expenses        -> Expense[]
 *   POST   /expenses        -> Expense        (body: NewExpense)
 *   PATCH  /expenses/:id     -> Expense        (body: ExpenseUpdate)
 *   DELETE /expenses/:id     -> 204
 */
export class ApiExpenseRepository implements ExpenseRepository {
  constructor(private readonly baseUrl: string) {}

  private async request<T>(path: string, init?: RequestInit): Promise<T> {
    const res = await fetch(`${this.baseUrl}${path}`, {
      headers: { 'Content-Type': 'application/json' },
      ...init,
    });
    if (!res.ok) {
      throw new Error(`Request failed: ${res.status} ${res.statusText}`);
    }
    if (res.status === 204) return undefined as T;
    return (await res.json()) as T;
  }

  list(): Promise<Expense[]> {
    return this.request<Expense[]>('/expenses');
  }

  create(input: NewExpense): Promise<Expense> {
    return this.request<Expense>('/expenses', {
      method: 'POST',
      body: JSON.stringify(input),
    });
  }

  update(id: string, changes: ExpenseUpdate): Promise<Expense> {
    return this.request<Expense>(`/expenses/${id}`, {
      method: 'PATCH',
      body: JSON.stringify(changes),
    });
  }

  async remove(id: string): Promise<void> {
    await this.request<void>(`/expenses/${id}`, { method: 'DELETE' });
  }
}
