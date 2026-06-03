import {
  createContext,
  useCallback,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import type { Expense, NewExpense, ExpenseUpdate } from '../types';
import { expenseRepository } from '../api';

export interface ExpensesContextValue {
  expenses: Expense[];
  loading: boolean;
  error: string | null;
  addExpense: (input: NewExpense) => Promise<void>;
  editExpense: (id: string, changes: ExpenseUpdate) => Promise<void>;
  deleteExpense: (id: string) => Promise<void>;
}

export const ExpensesContext = createContext<ExpensesContextValue | undefined>(
  undefined,
);

export function ExpensesProvider({ children }: { children: ReactNode }) {
  const [expenses, setExpenses] = useState<Expense[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let active = true;
    expenseRepository
      .list()
      .then((data) => {
        if (active) setExpenses(data);
      })
      .catch((e: unknown) => {
        if (active) setError(e instanceof Error ? e.message : 'Failed to load');
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  const addExpense = useCallback(async (input: NewExpense) => {
    const created = await expenseRepository.create(input);
    setExpenses((prev) => [...prev, created]);
  }, []);

  const editExpense = useCallback(
    async (id: string, changes: ExpenseUpdate) => {
      const updated = await expenseRepository.update(id, changes);
      setExpenses((prev) => prev.map((e) => (e.id === id ? updated : e)));
    },
    [],
  );

  const deleteExpense = useCallback(async (id: string) => {
    await expenseRepository.remove(id);
    setExpenses((prev) => prev.filter((e) => e.id !== id));
  }, []);

  const value = useMemo<ExpensesContextValue>(
    () => ({ expenses, loading, error, addExpense, editExpense, deleteExpense }),
    [expenses, loading, error, addExpense, editExpense, deleteExpense],
  );

  return (
    <ExpensesContext.Provider value={value}>
      {children}
    </ExpensesContext.Provider>
  );
}
