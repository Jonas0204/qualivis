import { MarkdownView } from '../../../shared/components/MarkdownView';
import { UserName } from '../../../shared/components/UserName';
import { Button } from '../../../ui/Button/Button';
import type { Order } from '../types';
import { OrderAvatar } from './OrderAvatar';
import { OrderTooltip } from './OrderTooltip';

type OrderHistoryProps = {
  items: Order[];
  onSelect?: (id: string) => void;
  loading?: boolean;
};

export function OrderHistory({ items, onSelect, loading }: OrderHistoryProps) {
  if (loading) {
    return null;
  }

  return (
    <section className="order-history">
      <OrderTooltip label="Order tooltip" />
      <OrderAvatar label="Order avatar" />
      <Button>Import</Button>
      <UserName />
      <MarkdownView />
    </section>
  );
}
