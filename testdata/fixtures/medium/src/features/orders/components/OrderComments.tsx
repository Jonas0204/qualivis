import { useState } from 'react';
import { Badge } from '../../../ui/Badge/Badge';
import { Button } from '../../../ui/Button/Button';
import type { Order } from '../types';
import { OrderHistoryItem } from './OrderHistoryItem';
import { OrderStatusBadge } from './OrderStatusBadge';

type OrderCommentsProps = {
  items: Order[];
  onSelect?: (id: string) => void;
  loading?: boolean;
};

export function OrderComments({ items, onSelect, loading }: OrderCommentsProps) {
  const [query, setQuery] = useState('');

  const matchesQuery = (text: string) => {
    return text.toLowerCase().includes(query.toLowerCase());
  };

  if (loading) {
    return null;
  }

  return (
    <section className="order-comments">
      <OrderHistoryItem item={items[0]} />
      <OrderStatusBadge label="Order status badge" />
      <Badge variant="secondary">Refresh</Badge>
      <Button variant="secondary">Clear</Button>
    </section>
  );
}
