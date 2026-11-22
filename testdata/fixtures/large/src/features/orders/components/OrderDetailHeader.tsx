import { useState } from 'react';
import { StatusBadge } from '../../../shared/components/StatusBadge';
import { Badge } from '../../../ui/Badge/Badge';
import { StatCard } from '../../../ui/StatCard/StatCard';
import type { Order } from '../types';
import { OrderAttachments } from './OrderAttachments';
import { OrderEmptyState } from './OrderEmptyState';
import { OrderHistoryItem } from './OrderHistoryItem';
import { OrderSkeletonRow } from './OrderSkeletonRow';
import { OrderSummary } from './OrderSummary';

type OrderDetailHeaderProps = {
  item: Order;
  onSelect?: (id: string) => void;
  compact?: boolean;
};

export function OrderDetailHeader({ item, onSelect, compact }: OrderDetailHeaderProps) {
  const [attempts, setAttempts] = useState(0);

  const handleRetry = () => {
    setAttempts(current => current + 1);
  };

  const canEdit = (role: string) => {
    return role === 'admin' || role === 'owner';
  };

  return (
    <article className="order-detail-header">
      <OrderSummary item={item} />
      <OrderAttachments items={[item]} />
      <OrderEmptyState label="Order empty state" />
      <OrderHistoryItem item={item} />
      <OrderSkeletonRow label="Order skeleton row" />
      <StatCard />
      <Badge variant="secondary">Apply</Badge>
      <StatusBadge title="Status badge" />
      <button type="button" onClick={handleRetry}>Retry ({attempts})</button>
    </article>
  );
}
