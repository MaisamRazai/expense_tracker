import type { ExpenseCategory } from '../types';

/** Ordered list of all categories, used to populate selects. */
export const CATEGORIES: ExpenseCategory[] = [
  'Food',
  'Transport',
  'Housing',
  'Utilities',
  'Entertainment',
  'Health',
  'Shopping',
  'Other',
];

/** Stable color per category, used by the list and the chart. */
export const CATEGORY_COLORS: Record<ExpenseCategory, string> = {
  Food: '#ef5350',
  Transport: '#42a5f5',
  Housing: '#ab47bc',
  Utilities: '#26a69a',
  Entertainment: '#ffa726',
  Health: '#66bb6a',
  Shopping: '#ec407a',
  Other: '#78909c',
};
