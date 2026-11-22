import { type FormEvent, useState } from 'react';
import { PermissionGate } from '../../../shared/components/PermissionGate';
import { Icon } from '../../../ui/Icon/Icon';
import { ProductStatusBadge } from '../../products/components/ProductStatusBadge';
import type { Order } from '../types';
import { OrderAvatar } from './OrderAvatar';
import { OrderColumnToggle } from './OrderColumnToggle';

type OrderCardProps = {
  item: Order;
  onSelect?: (id: string) => void;
  compact?: boolean;
};

export function OrderCard({ item, onSelect, compact }: OrderCardProps) {
  const [draft, setDraft] = useState('');

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    if (draft.trim().length === 0) {
      return;
    }
    setDraft('');
  };

  const pickColor = (status: string) => {
    switch (status) {
      case 'open':
        return 'blue';
      case 'done':
        return 'green';
      case 'failed':
        return 'red';
      default:
        return 'gray';
    }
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

  if (!item) {
    return null;
  }

  return (
    <article className="order-card">
      <OrderColumnToggle />
      <OrderAvatar label="Order avatar" />
      <Icon />
      <PermissionGate />
      <ProductStatusBadge label="Product status badge" />
      <button type="submit" onClick={handleSubmit}>Save</button>
    </article>
  );
}
