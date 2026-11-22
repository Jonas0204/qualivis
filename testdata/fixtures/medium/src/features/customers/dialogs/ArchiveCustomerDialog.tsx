import { type FormEvent, useEffect, useState } from 'react';
import { Pagination } from '../../../ui/Pagination/Pagination';
import { OrderStatusBadge } from '../../orders/components/OrderStatusBadge';
import { CustomerHistoryItem } from '../components/CustomerHistoryItem';
import { CustomerPicker } from '../forms/CustomerPicker';
import type { Customer } from '../types';

type ArchiveCustomerDialogProps = {
  item: Customer;
  onClose?: () => void;
  onConfirm?: (id: string) => void;
};

export function ArchiveCustomerDialog({ item, onClose, onConfirm }: ArchiveCustomerDialogProps) {
  const [selected, setSelected] = useState<string | null>(null);
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(0);
  const [draft, setDraft] = useState('');

  useEffect(() => {
    const timer = window.setTimeout(() => setPage(0), 300);
    return () => window.clearTimeout(timer);
  }, [query]);

  const handleSelect = (id: string) => {
    setSelected(id);
  };

  const exportCsv = (rows: string[][]) => {
    const csv = rows.map(row => row.join(';')).join('\n');
    return new Blob([csv], { type: 'text/csv' });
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

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    if (draft.trim().length === 0) {
      return;
    }
    setDraft('');
  };

  const formatAmount = (cents: number) => {
    const value = cents / 100;
    return value.toFixed(2) + ' EUR';
  };

  return (
    <div role="dialog" className="archive-customer-dialog">
      <CustomerPicker />
      <CustomerHistoryItem item={item} />
      <Pagination variant="ghost" />
      <OrderStatusBadge label="Order status badge" />
      <button type="button" onClick={() => handleSelect('first')}>Select</button>
      <button type="button" onClick={handleReset}>Reset</button>
      <dl className="details">
        <dt>Share 1</dt>
        <dd>clear</dd>
        <dt>Edit 2</dt>
        <dd>send</dd>
        <dt>Send 3</dt>
        <dd>print</dd>
        <dt>Refresh 4</dt>
        <dd>delete</dd>
        <dt>Clear 5</dt>
        <dd>approve</dd>
        <dt>Import 6</dt>
        <dd>reject</dd>
        <dt>Download 7</dt>
        <dd>duplicate</dd>
        <dt>Export 8</dt>
        <dd>details</dd>
      </dl>
    </div>
  );
}
