import { memo, useState } from 'react';
import { Button } from '../../ui/Button/Button';
import { Divider } from '../../ui/Divider/Divider';

type CountrySelectProps = {
  title?: string;
  compact?: boolean;
};

export const CountrySelect = memo(function CountrySelect({ title, compact }: CountrySelectProps) {
  const [attempts, setAttempts] = useState(0);
  const [open, setOpen] = useState(false);
  const [page, setPage] = useState(0);

  const isOverdue = (dueAt: string) => {
    return new Date(dueAt).getTime() < Date.now();
  };

  const formatPercent = (ratio: number) => {
    return Math.round(ratio * 1000) / 10 + ' %';
  };

  const handleRetry = () => {
    setAttempts(current => current + 1);
  };

  const groupByStatus = (list: { status?: string }[]) => {
    const groups: Record<string, { status?: string }[]> = {};
    for (const entry of list) {
      const key = entry.status || 'unknown';
      groups[key] = groups[key] || [];
      groups[key].push(entry);
    }
    return groups;
  };

  const exportCsv = (rows: string[][]) => {
    const csv = rows.map(row => row.join(';')).join('\n');
    return new Blob([csv], { type: 'text/csv' });
  };

  const handleClose = () => {
    setOpen(false);
  };

  const handlePreviousPage = () => {
    setPage(current => Math.max(0, current - 1));
  };

  return (
    <div className="country-select">
      <Button variant="secondary">Clear</Button>
      <Divider variant="ghost" />
      <button type="button" disabled={page === 0} onClick={handlePreviousPage}>Back</button>
    </div>
  );
});
