import { Paper, Stack, Typography } from '@mui/material';
import type { ReactNode } from 'react';

export interface PanelProps {
  title?: string;
  /** Right-aligned controls in the panel header. */
  action?: ReactNode;
  children: ReactNode;
}

/** Outlined surface with an optional title row — the standard content card. */
export default function Panel({ title, action, children }: PanelProps) {
  return (
    <Paper variant="outlined" sx={{ p: 3 }}>
      {(title || action) && (
        <Stack
          direction="row"
          alignItems="center"
          justifyContent="space-between"
          sx={{ mb: 2 }}
        >
          {title && <Typography variant="h6">{title}</Typography>}
          {action}
        </Stack>
      )}
      {children}
    </Paper>
  );
}
