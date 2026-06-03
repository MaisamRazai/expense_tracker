import { PieChart } from '@mui/x-charts/PieChart';
import { useTranslation } from 'react-i18next';
import { EmptyState, Panel } from '@shared/ui';
import { formatCurrency } from '@shared/utils';
import type { Expense, ExpenseCategory } from '../types';
import { CATEGORY_COLORS } from '../utils/categories';

interface CategoryChartProps {
  expenses: Expense[];
}

export default function CategoryChart({ expenses }: CategoryChartProps) {
  const { t } = useTranslation();
  const totals = new Map<ExpenseCategory, number>();
  for (const e of expenses) {
    totals.set(e.category, (totals.get(e.category) ?? 0) + e.amount);
  }

  const data = [...totals.entries()]
    .map(([category, value]) => ({
      id: category,
      label: t(`expenses.categories.${category}`),
      value,
      color: CATEGORY_COLORS[category],
    }))
    .sort((a, b) => b.value - a.value);

  return (
    <Panel title={t('expenses.chartTitle')}>
      {data.length === 0 ? (
        <EmptyState title={t('expenses.chartNoData')} minHeight={220} />
      ) : (
        <PieChart
          series={[
            {
              data,
              innerRadius: 50,
              paddingAngle: 2,
              cornerRadius: 4,
              valueFormatter: (item) => formatCurrency(item.value),
            },
          ]}
          height={240}
        />
      )}
    </Panel>
  );
}
