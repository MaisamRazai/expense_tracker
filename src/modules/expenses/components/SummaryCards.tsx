import { Stack } from '@mui/material';
import { useTranslation } from 'react-i18next';
import { StatCard } from '@shared/ui';
import { formatCurrency } from '@shared/utils';
import type { Expense } from '../types';

interface SummaryCardsProps {
  expenses: Expense[];
}

function thisMonthTotal(expenses: Expense[]): number {
  const now = new Date();
  const prefix = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}`;
  return expenses
    .filter((e) => e.date.startsWith(prefix))
    .reduce((sum, e) => sum + e.amount, 0);
}

export default function SummaryCards({ expenses }: SummaryCardsProps) {
  const { t } = useTranslation();
  const total = expenses.reduce((sum, e) => sum + e.amount, 0);
  const monthTotal = thisMonthTotal(expenses);
  const count = expenses.length;
  const average = count ? total / count : 0;

  return (
    <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2}>
      <StatCard label={t('expenses.summaryTotal')} value={formatCurrency(total)} />
      <StatCard label={t('expenses.summaryMonth')} value={formatCurrency(monthTotal)} />
      <StatCard label={t('expenses.summaryCount')} value={String(count)} />
      <StatCard label={t('expenses.summaryAverage')} value={formatCurrency(average)} />
    </Stack>
  );
}
