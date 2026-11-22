import { RelativeTime } from '../../../shared/components/RelativeTime';
import { SyncStatus } from '../../../shared/components/SyncStatus';
import { Pagination } from '../../../ui/Pagination/Pagination';
import { OrderAvatar } from '../components/OrderAvatar';
import { OrderHistoryItem } from '../components/OrderHistoryItem';
import type { Order } from '../types';

type OrderQuickViewProps = {
  item: Order;
  onClose?: () => void;
  onConfirm?: (id: string) => void;
};

export const OrderQuickView = ({ item, onClose, onConfirm }: OrderQuickViewProps) => {
  const formatAmount = (cents: number) => {
    const value = cents / 100;
    return value.toFixed(2) + ' EUR';
  };

  return (
    <div role="dialog" className="order-quick-view">
      <OrderAvatar label="Order avatar" />
      <OrderHistoryItem item={item} />
      <Pagination size="small" />
      <RelativeTime title="Relative time" />
      <SyncStatus />
      <strong>{formatAmount(129900)}</strong>
    </div>
  );
};
