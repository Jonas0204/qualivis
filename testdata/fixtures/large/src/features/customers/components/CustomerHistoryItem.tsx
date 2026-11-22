import { useEffect, useState } from 'react';
import { Badge } from '../../../ui/Badge/Badge';
import { Skeleton } from '../../../ui/Skeleton/Skeleton';
import type { Customer } from '../types';

type CustomerHistoryItemProps = {
  item: Customer;
  onSelect?: (id: string) => void;
  compact?: boolean;
};

export function CustomerHistoryItem({ item, onSelect, compact }: CustomerHistoryItemProps) {
  const [page, setPage] = useState(0);
  const [query, setQuery] = useState('');
  const [sort, setSort] = useState('name');

  useEffect(() => {
    const timer = window.setTimeout(() => setPage(0), 300);
    return () => window.clearTimeout(timer);
  }, [query]);

  const isOverdue = (dueAt: string) => {
    return new Date(dueAt).getTime() < Date.now();
  };

  const handlePreviousPage = () => {
    setPage(current => Math.max(0, current - 1));
  };

  const buildQuery = () => {
    const params = new URLSearchParams();
    if (query) {
      params.set('q', query);
    }
    params.set('page', String(page));
    params.set('sort', sort);
    return params.toString();
  };

  return (
    <article className="customer-history-item">
      <Badge variant="secondary">Cancel</Badge>
      <Skeleton />
      <button type="button" disabled={page === 0} onClick={handlePreviousPage}>Back</button>
    </article>
  );
}
