const currencyFormatter = new Intl.NumberFormat(undefined, {
  style: 'currency',
  currency: 'USD',
});

export function formatCurrency(amount: number): string {
  return currencyFormatter.format(amount);
}

export function formatDate(isoDate: string): string {
  // isoDate is YYYY-MM-DD; append time to avoid timezone shifting the day.
  const d = new Date(`${isoDate}T00:00:00`);
  if (Number.isNaN(d.getTime())) return isoDate;
  return d.toLocaleDateString(undefined, {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });
}

/** Today's date as a YYYY-MM-DD string, suitable for a date input default. */
export function todayIso(): string {
  return new Date().toISOString().slice(0, 10);
}
