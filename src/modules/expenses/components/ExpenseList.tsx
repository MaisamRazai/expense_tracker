import { useMemo, useState } from 'react';
import {
  Chip,
  IconButton,
  MenuItem,
  Stack,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableRow,
  TextField,
  Tooltip,
} from '@mui/material';
import DeleteOutlineIcon from '@mui/icons-material/DeleteOutline';
import { useTranslation } from 'react-i18next';
import { EmptyState, Panel } from '@shared/ui';
import { formatCurrency, formatDate } from '@shared/utils';
import type { Expense, ExpenseCategory } from '../types';
import { CATEGORIES, CATEGORY_COLORS } from '../utils/categories';

interface ExpenseListProps {
  expenses: Expense[];
  onDelete: (id: string) => void;
}

type CategoryFilter = ExpenseCategory | 'All';

export default function ExpenseList({ expenses, onDelete }: ExpenseListProps) {
  const { t } = useTranslation();
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState<CategoryFilter>('All');

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return expenses
      .filter((e) => (category === 'All' ? true : e.category === category))
      .filter((e) => (q ? e.description.toLowerCase().includes(q) : true))
      .sort((a, b) => b.date.localeCompare(a.date));
  }, [expenses, search, category]);

  const filters = (
    <Stack direction="row" spacing={2}>
      <TextField
        size="small"
        label={t('expenses.search')}
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />
      <TextField
        size="small"
        select
        label={t('expenses.fieldCategory')}
        value={category}
        onChange={(e) => setCategory(e.target.value as CategoryFilter)}
        sx={{ minWidth: 140 }}
      >
        <MenuItem value="All">{t('expenses.filterAll')}</MenuItem>
        {CATEGORIES.map((c) => (
          <MenuItem key={c} value={c}>
            {t(`expenses.categories.${c}`)}
          </MenuItem>
        ))}
      </TextField>
    </Stack>
  );

  return (
    <Panel title={t('expenses.listTitle')} action={filters}>
      {filtered.length === 0 ? (
        <EmptyState
          title={
            expenses.length === 0
              ? t('expenses.emptyNoneTitle')
              : t('expenses.emptyNoMatchTitle')
          }
          description={
            expenses.length === 0
              ? t('expenses.emptyNoneDesc')
              : t('expenses.emptyNoMatchDesc')
          }
        />
      ) : (
        <Table size="small">
          <TableHead>
            <TableRow>
              <TableCell>{t('expenses.colDescription')}</TableCell>
              <TableCell>{t('expenses.colCategory')}</TableCell>
              <TableCell>{t('expenses.colDate')}</TableCell>
              <TableCell align="right">{t('expenses.colAmount')}</TableCell>
              <TableCell align="right" />
            </TableRow>
          </TableHead>
          <TableBody>
            {filtered.map((e) => (
              <TableRow key={e.id} hover>
                <TableCell>{e.description}</TableCell>
                <TableCell>
                  <Chip
                    label={t(`expenses.categories.${e.category}`)}
                    size="small"
                    sx={{
                      bgcolor: CATEGORY_COLORS[e.category],
                      color: '#fff',
                      fontWeight: 600,
                    }}
                  />
                </TableCell>
                <TableCell>{formatDate(e.date)}</TableCell>
                <TableCell align="right" sx={{ fontWeight: 600 }}>
                  {formatCurrency(e.amount)}
                </TableCell>
                <TableCell align="right">
                  <Tooltip title={t('expenses.delete')}>
                    <IconButton
                      size="small"
                      onClick={() => onDelete(e.id)}
                      aria-label={`${t('expenses.delete')} ${e.description}`}
                    >
                      <DeleteOutlineIcon fontSize="small" />
                    </IconButton>
                  </Tooltip>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      )}
    </Panel>
  );
}
