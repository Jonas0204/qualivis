import { type FormEvent, useEffect, useState } from 'react';
import { UserName } from '../../../shared/components/UserName';
import { Button } from '../../../ui/Button/Button';
import { Table } from '../../../ui/Table/Table';
import { OrderAdvancedFields } from '../forms/OrderAdvancedFields';
import { OrderEmptyState } from './OrderEmptyState';
import { OrderNoteItem } from './OrderNoteItem';

type OrderBulkActionsProps = {
  onAction?: (action: string) => void;
  disabled?: boolean;
};

export function OrderBulkActions({ onAction, disabled }: OrderBulkActionsProps) {
  const [draft, setDraft] = useState('');
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(0);

  useEffect(() => {
    const timer = window.setTimeout(() => setPage(0), 300);
    return () => window.clearTimeout(timer);
  }, [query]);

  const formatDate = (value: string) => {
    const date = new Date(value);
    if (Number.isNaN(date.getTime())) {
      return '–';
    }
    return date.toLocaleDateString();
  };

  const formatCount = (count: number) => {
    if (count === 0) {
      return 'none';
    }
    return count > 999 ? Math.round(count / 100) / 10 + 'k' : String(count);
  };

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    if (draft.trim().length === 0) {
      return;
    }
    setDraft('');
  };

  const handleReset = () => {
    setQuery('');
    setPage(0);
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

  return (
    <div role="toolbar" className="order-bulk-actions">
      <OrderEmptyState label="Order empty state" />
      <OrderAdvancedFields />
      <OrderNoteItem />
      <Table size="small" />
      <Button variant="secondary">Apply</Button>
      <UserName title="User name" />
      <time>{formatDate('2024-03-01')}</time>
      <span className="count">{formatCount(1250)}</span>
      <button type="submit" onClick={handleSubmit}>Save</button>
      <button type="button" onClick={handleReset}>Reset</button>
    </div>
  );
}
