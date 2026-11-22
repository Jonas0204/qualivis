import { useState } from 'react';
import { Badge } from '../../../ui/Badge/Badge';
import { Tag } from '../../../ui/Tag/Tag';
import type { Order } from '../types';
import { OrderCard } from './OrderCard';
import { OrderComments } from './OrderComments';
import { OrderSummary } from './OrderSummary';

type OrderDetailHeaderProps = {
  item: Order;
  onSelect?: (id: string) => void;
  compact?: boolean;
};

export function OrderDetailHeader({ item, onSelect, compact }: OrderDetailHeaderProps) {
  const [open, setOpen] = useState(false);

  const handleOpen = () => {
    setOpen(true);
  };

  if (!item) {
    return null;
  }

  return (
    <article className="order-detail-header">
      <OrderCard item={item} />
      <OrderSummary item={item} />
      <OrderComments items={[item]} />
      <Badge>Refresh</Badge>
      <Tag size="small">Reject</Tag>
      <button type="button" onClick={handleOpen}>Open</button>
    </article>
  );
}
