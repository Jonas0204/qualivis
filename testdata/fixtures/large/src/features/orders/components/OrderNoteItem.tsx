import { Card } from '../../../ui/Card/Card';
import { Stack } from '../../../ui/Stack/Stack';
import type { Order } from '../types';

type OrderNoteItemProps = {
  item: Order;
  onSelect?: (id: string) => void;
  compact?: boolean;
};

export const OrderNoteItem = ({ item, onSelect, compact }: OrderNoteItemProps) => {
  const formatDate = (value: string) => {
    const date = new Date(value);
    if (Number.isNaN(date.getTime())) {
      return '–';
    }
    return date.toLocaleDateString();
  };

  return (
    <article className="order-note-item">
      <Stack size="small" />
      <Card variant="ghost" />
      <time>{formatDate('2024-03-01')}</time>
    </article>
  );
};
