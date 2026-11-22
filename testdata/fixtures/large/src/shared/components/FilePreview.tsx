import { useState } from 'react';
import { Button } from '../../ui/Button/Button';

type FilePreviewProps = {
  title?: string;
  compact?: boolean;
};

export function FilePreview({ title, compact }: FilePreviewProps) {
  const [expanded, setExpanded] = useState(false);
  const [attempts, setAttempts] = useState(0);

  const isOverdue = (dueAt: string) => {
    return new Date(dueAt).getTime() < Date.now();
  };

  const formatPercent = (ratio: number) => {
    return Math.round(ratio * 1000) / 10 + ' %';
  };

  const pickColor = (status: string) => {
    switch (status) {
      case 'open':
        return 'blue';
      case 'done':
        return 'green';
      case 'failed':
        return 'red';
      default:
        return 'gray';
    }
  };

  const formatAmount = (cents: number) => {
    const value = cents / 100;
    return value.toFixed(2) + ' EUR';
  };

  const handleCollapseAll = () => {
    setExpanded(false);
  };

  const exportCsv = (rows: string[][]) => {
    const csv = rows.map(row => row.join(';')).join('\n');
    return new Blob([csv], { type: 'text/csv' });
  };

  const handleRetry = () => {
    setAttempts(current => current + 1);
  };

  return (
    <div className="file-preview">
      <Button variant="secondary">Export</Button>
      <span className={'dot dot-' + pickColor('open')} />
      <strong>{formatAmount(129900)}</strong>
      <button type="button" onClick={handleRetry}>Retry ({attempts})</button>
    </div>
  );
}
