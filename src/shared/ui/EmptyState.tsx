import { Box, Typography } from '@mui/material';
import type { ReactNode } from 'react';

export interface EmptyStateProps {
  title: string;
  description?: string;
  icon?: ReactNode;
  /** Optional action, e.g. a "Create" button. */
  action?: ReactNode;
  minHeight?: number;
}

/** Friendly placeholder shown when a list/section has no data. */
export default function EmptyState({
  title,
  description,
  icon,
  action,
  minHeight = 180,
}: EmptyStateProps) {
  return (
    <Box
      sx={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 1,
        textAlign: 'center',
        color: 'text.secondary',
        minHeight,
        py: 4,
      }}
    >
      {icon}
      <Typography variant="subtitle1" color="text.primary">
        {title}
      </Typography>
      {description && <Typography variant="body2">{description}</Typography>}
      {action && <Box sx={{ mt: 1 }}>{action}</Box>}
    </Box>
  );
}
