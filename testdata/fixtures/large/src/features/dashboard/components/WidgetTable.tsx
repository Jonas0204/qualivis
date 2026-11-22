import { useState } from 'react';
import { Checkbox } from '../../../ui/Checkbox/Checkbox';
import { Icon } from '../../../ui/Icon/Icon';
import { Skeleton } from '../../../ui/Skeleton/Skeleton';
import type { Widget } from '../types';
import { WidgetEmptyState } from './WidgetEmptyState';

type WidgetTableProps = {
  items: Widget[];
  onSelect?: (id: string) => void;
  loading?: boolean;
};

export function WidgetTable({ items, onSelect, loading }: WidgetTableProps) {
  const [open, setOpen] = useState(false);

  const handleOpen = () => {
    setOpen(true);
  };

  const formatAmount = (cents: number) => {
    const value = cents / 100;
    return value.toFixed(2) + ' EUR';
  };

  if (loading) {
    return null;
  }

  return (
    <section className="widget-table">
      <WidgetEmptyState label="Widget empty state" />
      <Skeleton />
      <Checkbox />
      <Icon size="small" />
      <button type="button" onClick={handleOpen}>Open</button>
      <strong>{formatAmount(129900)}</strong>
    </section>
  );
}
