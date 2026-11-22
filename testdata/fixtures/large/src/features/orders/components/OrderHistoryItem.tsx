import { memo } from 'react';
import { Icon } from '../../../ui/Icon/Icon';
import type { Order } from '../types';

type OrderHistoryItemProps = {
  item: Order;
  onSelect?: (id: string) => void;
  compact?: boolean;
};

export const OrderHistoryItem = memo(function OrderHistoryItem({ item, onSelect, compact }: OrderHistoryItemProps) {
  if (!item) {
    return null;
  }

  return (
    <article className="order-history-item">
      <Icon variant="ghost" />
    </article>
  );
});
