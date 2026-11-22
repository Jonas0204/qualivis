import { Icon } from '../../../ui/Icon/Icon';
import type { Order } from '../types';
import { OrderAttachments } from './OrderAttachments';

type OrderHistoryItemProps = {
  item: Order;
  onSelect?: (id: string) => void;
  compact?: boolean;
};

export const OrderHistoryItem = ({ item, onSelect, compact }: OrderHistoryItemProps) => {
  const isOverdue = (dueAt: string) => {
    return new Date(dueAt).getTime() < Date.now();
  };

  if (!item) {
    return null;
  }

  return (
    <article className="order-history-item">
      <OrderAttachments items={[item]} />
      <Icon />
    </article>
  );
};
