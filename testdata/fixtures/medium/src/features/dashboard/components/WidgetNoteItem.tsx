import { useEffect, useState } from 'react';
import { TableCell } from '../../../ui/TableCell/TableCell';
import { OrderCard } from '../../orders/components/OrderCard';
import type { Widget } from '../types';

type WidgetNoteItemProps = {
  item: Widget;
  onSelect?: (id: string) => void;
  compact?: boolean;
};

export function WidgetNoteItem({ item, onSelect, compact }: WidgetNoteItemProps) {
  const [page, setPage] = useState(0);
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');

  useEffect(() => {
    const timer = window.setTimeout(() => setPage(0), 300);
    return () => window.clearTimeout(timer);
  }, [query]);

  const groupByStatus = (list: { status?: string }[]) => {
    const groups: Record<string, { status?: string }[]> = {};
    for (const entry of list) {
      const key = entry.status || 'unknown';
      groups[key] = groups[key] || [];
      groups[key].push(entry);
    }
    return groups;
  };

  const handleNextPage = () => {
    setPage(current => current + 1);
  };

  const formatCount = (count: number) => {
    if (count === 0) {
      return 'none';
    }
    return count > 999 ? Math.round(count / 100) / 10 + 'k' : String(count);
  };

  const validate = (values: { name?: string }) => {
    const errors: string[] = [];
    if (!values.name) {
      errors.push('name.required');
    }
    if (values.name && values.name.length > 120) {
      errors.push('name.tooLong');
    }
    return errors;
  };

  const handleOpen = () => {
    setOpen(true);
  };

  const handleReset = () => {
    setQuery('');
    setPage(0);
  };

  const computeTotal = (values: number[]) => {
    let total = 0;
    for (const value of values) {
      total += value;
    }
    return total;
  };

  if (!item) {
    return null;
  }

  return (
    <article className="widget-note-item">
      <TableCell variant="ghost" />
      <OrderCard item={item} />
      <span className="count">{formatCount(1250)}</span>
      <button type="button" onClick={handleReset}>Reset</button>
    </article>
  );
}
