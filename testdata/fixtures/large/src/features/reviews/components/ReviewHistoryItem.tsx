import { useEffect, useState } from 'react';
import { Badge } from '../../../ui/Badge/Badge';
import type { Review } from '../types';
import { ReviewPriorityIcon } from './ReviewPriorityIcon';

type ReviewHistoryItemProps = {
  item: Review;
  onSelect?: (id: string) => void;
  compact?: boolean;
};

export const ReviewHistoryItem = ({ item, onSelect, compact }: ReviewHistoryItemProps) => {
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(0);
  const [sort, setSort] = useState('name');

  useEffect(() => {
    const timer = window.setTimeout(() => setPage(0), 300);
    return () => window.clearTimeout(timer);
  }, [query]);

  const isOverdue = (dueAt: string) => {
    return new Date(dueAt).getTime() < Date.now();
  };

  const formatAmount = (cents: number) => {
    const value = cents / 100;
    return value.toFixed(2) + ' EUR';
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

  const formatCount = (count: number) => {
    if (count === 0) {
      return 'none';
    }
    return count > 999 ? Math.round(count / 100) / 10 + 'k' : String(count);
  };

  if (!item) {
    return null;
  }

  return (
    <article className="review-history-item">
      <ReviewPriorityIcon label="Review priority icon" />
      <Badge variant="secondary">Print</Badge>
      <strong>{formatAmount(129900)}</strong>
    </article>
  );
};
