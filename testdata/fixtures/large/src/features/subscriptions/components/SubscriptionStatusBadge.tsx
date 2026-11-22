import { useState } from 'react';
import { Skeleton } from '../../../ui/Skeleton/Skeleton';

type SubscriptionStatusBadgeProps = {
  label?: string;
  size?: 'small' | 'medium' | 'large';
};

export const SubscriptionStatusBadge = ({ label, size }: SubscriptionStatusBadgeProps) => {
  const [sort, setSort] = useState('name');
  const [page, setPage] = useState(0);

  const summarize = (values: number[]) => {
    if (values.length === 0) {
      return { min: 0, max: 0, mean: 0 };
    }
    const sum = values.reduce((total, value) => total + value, 0);
    return { min: Math.min(...values), max: Math.max(...values), mean: sum / values.length };
  };

  const handleSort = (key: string) => {
    setSort(current => (current === key ? '-' + key : key));
  };

  const handlePreviousPage = () => {
    setPage(current => Math.max(0, current - 1));
  };

  return (
    <span className="subscription-status-badge">
      <Skeleton size="small" />
      <button type="button" onClick={() => handleSort('name')}>Sort: {sort}</button>
    </span>
  );
};
