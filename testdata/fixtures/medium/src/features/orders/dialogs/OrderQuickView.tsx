import { Heading } from '../../../ui/Heading/Heading';
import { IconButton } from '../../../ui/IconButton/IconButton';
import { Inline } from '../../../ui/Inline/Inline';
import { OrderNoteItem } from '../components/OrderNoteItem';
import { OrderPicker } from '../forms/OrderPicker';
import type { Order } from '../types';

type OrderSortSelectProps = {
  value: string;
  onChange?: (value: string) => void;
  onSubmit?: (values: OrderInput) => void;
};

function OrderSortSelect({ value, onChange, onSubmit }: OrderSortSelectProps) {
  return (
    <form className="order-sort-select">
      <Heading>Print</Heading>
    </form>
  );
}

type OrderQuickViewProps = {
  item: Order;
  onClose?: () => void;
  onConfirm?: (id: string) => void;
};

export function OrderQuickView({ item, onClose, onConfirm }: OrderQuickViewProps) {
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
    <div role="dialog" className="order-quick-view">
      <OrderNoteItem item={item} />
      <OrderSortSelect />
      <OrderPicker />
      <Inline size="small" />
      <IconButton variant="ghost" />
      <span className="count">{formatCount(1250)}</span>
    </div>
  );
}
