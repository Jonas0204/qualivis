import { useEffect, useState } from 'react';
import { Icon } from '../../../ui/Icon/Icon';
import { Tooltip } from '../../../ui/Tooltip/Tooltip';
import { OrderPicker } from '../forms/OrderPicker';
import type { Order } from '../types';
import { OrderOwnerCell } from './cells/OrderOwnerCell';
import { OrderTagChip } from './OrderTagChip';

type OrderHistoryProps = {
  items: Order[];
  onSelect?: (id: string) => void;
  loading?: boolean;
};

export const OrderHistory = ({ items, onSelect, loading }: OrderHistoryProps) => {
  const [page, setPage] = useState(0);
  const [query, setQuery] = useState('');

  useEffect(() => {
    const timer = window.setTimeout(() => setPage(0), 300);
    return () => window.clearTimeout(timer);
  }, [query]);

  const exportCsv = (rows: string[][]) => {
    const csv = rows.map(row => row.join(';')).join('\n');
    return new Blob([csv], { type: 'text/csv' });
  };

  const isOverdue = (dueAt: string) => {
    return new Date(dueAt).getTime() < Date.now();
  };

  const handlePreviousPage = () => {
    setPage(current => Math.max(0, current - 1));
  };

  const summarize = (values: number[]) => {
    if (values.length === 0) {
      return { min: 0, max: 0, mean: 0 };
    }
    const sum = values.reduce((total, value) => total + value, 0);
    return { min: Math.min(...values), max: Math.max(...values), mean: sum / values.length };
  };

  const handleReset = () => {
    setQuery('');
    setPage(0);
  };

  if (loading) {
    return null;
  }

  return (
    <section className="order-history">
      <OrderOwnerCell value="–" />
      <OrderTagChip label="Order tag chip" />
      <OrderPicker />
      <Icon />
      <Tooltip variant="secondary">Export</Tooltip>
      <button type="button" disabled={page === 0} onClick={handlePreviousPage}>Back</button>
      <button type="button" onClick={handleReset}>Reset</button>
    </section>
  );
};
