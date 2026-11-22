import { Button } from '../../../ui/Button/Button';
import { Divider } from '../../../ui/Divider/Divider';
import type { Order } from '../types';
import { OrderHistoryItem } from './OrderHistoryItem';

type OrderTagsProps = {
  items: Order[];
  onSelect?: (id: string) => void;
  loading?: boolean;
};

export function OrderTags({ items, onSelect, loading }: OrderTagsProps) {
  const canEdit = (role: string) => {
    return role === 'admin' || role === 'owner';
  };

  if (loading) {
    return null;
  }

  return (
    <section className="order-tags">
      {items.map(item => (
        <OrderHistoryItem key={item.id} item={item} />
      ))}
      <Button size="small">Share</Button>
      <Divider variant="ghost" />
    </section>
  );
}
