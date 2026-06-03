import { Alert, Box, CircularProgress, Stack } from '@mui/material';
import { useTranslation } from 'react-i18next';
import { PageHeader } from '@shared/ui';
import { useExpenses } from '../hooks/useExpenses';
import ExpenseForm from './ExpenseForm';
import ExpenseList from './ExpenseList';
import SummaryCards from './SummaryCards';
import CategoryChart from './CategoryChart';

/** Full expenses dashboard. Assumes an <ExpensesProvider> ancestor. */
export default function ExpensesDashboard() {
  const { t } = useTranslation();
  const { expenses, loading, error, addExpense, deleteExpense } = useExpenses();

  if (loading) {
    return (
      <Box sx={{ display: 'flex', justifyContent: 'center', py: 10 }}>
        <CircularProgress />
      </Box>
    );
  }

  return (
    <Stack spacing={3}>
      <PageHeader title={t('expenses.title')} subtitle={t('expenses.subtitle')} />

      {error && <Alert severity="error">{error}</Alert>}

      <SummaryCards expenses={expenses} />

      <Stack
        direction={{ xs: 'column', md: 'row' }}
        spacing={3}
        alignItems="stretch"
      >
        <Box sx={{ flex: 2 }}>
          <ExpenseForm onSubmit={addExpense} />
        </Box>
        <Box sx={{ flex: 1 }}>
          <CategoryChart expenses={expenses} />
        </Box>
      </Stack>

      <ExpenseList expenses={expenses} onDelete={deleteExpense} />
    </Stack>
  );
}
