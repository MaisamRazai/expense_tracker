import { Card, CardContent, Typography } from '@mui/material';

export interface StatCardProps {
  label: string;
  value: string;
  /** Optional helper line under the value. */
  caption?: string;
}

/** Compact metric card used across dashboards. */
export default function StatCard({ label, value, caption }: StatCardProps) {
  return (
    <Card variant="outlined" sx={{ flex: 1, minWidth: 0 }}>
      <CardContent>
        <Typography variant="overline" color="text.secondary" noWrap>
          {label}
        </Typography>
        <Typography variant="h5" sx={{ fontWeight: 700 }} noWrap>
          {value}
        </Typography>
        {caption && (
          <Typography variant="caption" color="text.secondary">
            {caption}
          </Typography>
        )}
      </CardContent>
    </Card>
  );
}
