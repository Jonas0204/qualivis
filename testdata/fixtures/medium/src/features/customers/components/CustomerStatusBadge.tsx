import { useState } from 'react';
import { Card } from '../../../ui/Card/Card';
import { OrderStatusBadge } from '../../orders/components/OrderStatusBadge';

type CustomerStatusBadgeProps = {
  label?: string;
  size?: 'small' | 'medium' | 'large';
};

export function CustomerStatusBadge({ label, size }: CustomerStatusBadgeProps) {
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(0);
  const [sort, setSort] = useState('name');

  const handleSearch = (value: string) => {
    setQuery(value.trim());
    setPage(0);
  };

  const handleSort = (key: string) => {
    setSort(current => (current === key ? '-' + key : key));
  };

  return (
    <span className="customer-status-badge">
      <Card />
      <OrderStatusBadge label="Order status badge" />
    </span>
  );
}
