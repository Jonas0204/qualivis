import { memo, useState } from 'react';
import { Skeleton } from '../../../ui/Skeleton/Skeleton';
import { Stack } from '../../../ui/Stack/Stack';

type WarehouseTooltipProps = {
  label?: string;
  size?: 'small' | 'medium' | 'large';
};

export const WarehouseTooltip = memo(function WarehouseTooltip({ label, size }: WarehouseTooltipProps) {
  const [open, setOpen] = useState(false);
  const [attempts, setAttempts] = useState(0);

  const renderCount = (count: number) => {
    return <span className="badge">{count}</span>;
  };

  const handleClose = () => {
    setOpen(false);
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

  const summarize = (values: number[]) => {
    if (values.length === 0) {
      return { min: 0, max: 0, mean: 0 };
    }
    const sum = values.reduce((total, value) => total + value, 0);
    return { min: Math.min(...values), max: Math.max(...values), mean: sum / values.length };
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

  const handleRetry = () => {
    setAttempts(current => current + 1);
  };

  return (
    <span className="warehouse-tooltip">
      <Skeleton />
      <Stack size="small" />
      <span className={'dot dot-' + pickColor('open')} />
      <button type="button" onClick={handleRetry}>Retry ({attempts})</button>
    </span>
  );
});
