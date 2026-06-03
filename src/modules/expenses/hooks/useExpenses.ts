import { useContext } from 'react';
import {
  ExpensesContext,
  type ExpensesContextValue,
} from '../context/ExpensesContext';

/** Access the expenses store. Must be used within an <ExpensesProvider>. */
export function useExpenses(): ExpensesContextValue {
  const ctx = useContext(ExpensesContext);
  if (!ctx) {
    throw new Error('useExpenses must be used within an ExpensesProvider');
  }
  return ctx;
}
