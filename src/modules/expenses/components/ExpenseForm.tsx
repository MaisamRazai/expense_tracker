import { useState, type FormEvent } from 'react';
import {
  Box,
  Button,
  MenuItem,
  Stack,
  TextField,
} from '@mui/material';
import AddIcon from '@mui/icons-material/Add';
import { useTranslation } from 'react-i18next';
import { Panel } from '@shared/ui';
import { todayIso } from '@shared/utils';
import type { ExpenseCategory, NewExpense } from '../types';
import { CATEGORIES } from '../utils/categories';

interface ExpenseFormProps {
  onSubmit: (input: NewExpense) => Promise<void>;
}

const EMPTY = {
  description: '',
  amount: '',
  category: 'Food' as ExpenseCategory,
  date: todayIso(),
};

export default function ExpenseForm({ onSubmit }: ExpenseFormProps) {
  const { t } = useTranslation();
  const [form, setForm] = useState(EMPTY);
  const [submitting, setSubmitting] = useState(false);
  const [errors, setErrors] = useState<{ description?: string; amount?: string }>(
    {},
  );

  function validate(): boolean {
    const next: typeof errors = {};
    if (!form.description.trim()) {
      next.description = t('expenses.errorDescriptionRequired');
    }
    const amount = Number(form.amount);
    if (!form.amount || Number.isNaN(amount) || amount <= 0) {
      next.amount = t('expenses.errorAmount');
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (!validate()) return;
    setSubmitting(true);
    try {
      await onSubmit({
        description: form.description.trim(),
        amount: Number(form.amount),
        category: form.category,
        date: form.date,
      });
      setForm({ ...EMPTY, date: form.date });
      setErrors({});
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <Panel title={t('expenses.addExpense')}>
      <Box component="form" onSubmit={handleSubmit} noValidate>
        <Stack
          direction={{ xs: 'column', sm: 'row' }}
          spacing={2}
          alignItems="flex-start"
        >
          <TextField
            label={t('expenses.fieldDescription')}
            value={form.description}
            onChange={(e) => setForm({ ...form, description: e.target.value })}
            error={Boolean(errors.description)}
            helperText={errors.description}
            fullWidth
          />
          <TextField
            label={t('expenses.fieldAmount')}
            type="number"
            value={form.amount}
            onChange={(e) => setForm({ ...form, amount: e.target.value })}
            error={Boolean(errors.amount)}
            helperText={errors.amount}
            inputProps={{ min: 0, step: '0.01' }}
            sx={{ minWidth: 140 }}
          />
          <TextField
            select
            label={t('expenses.fieldCategory')}
            value={form.category}
            onChange={(e) =>
              setForm({ ...form, category: e.target.value as ExpenseCategory })
            }
            sx={{ minWidth: 160 }}
          >
            {CATEGORIES.map((c) => (
              <MenuItem key={c} value={c}>
                {t(`expenses.categories.${c}`)}
              </MenuItem>
            ))}
          </TextField>
          <TextField
            label={t('expenses.fieldDate')}
            type="date"
            value={form.date}
            onChange={(e) => setForm({ ...form, date: e.target.value })}
            InputLabelProps={{ shrink: true }}
            sx={{ minWidth: 170 }}
          />
          <Button
            type="submit"
            variant="contained"
            startIcon={<AddIcon />}
            disabled={submitting}
            sx={{ height: 56, px: 3, whiteSpace: 'nowrap' }}
          >
            {t('expenses.add')}
          </Button>
        </Stack>
      </Box>
    </Panel>
  );
}
