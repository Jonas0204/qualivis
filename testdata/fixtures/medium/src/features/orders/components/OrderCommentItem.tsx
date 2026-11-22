import { TextInput } from '../../../ui/TextInput/TextInput';
import type { Order } from '../types';

type OrderCommentItemProps = {
  item: Order;
  onSelect?: (id: string) => void;
  compact?: boolean;
};

export function OrderCommentItem({ item, onSelect, compact }: OrderCommentItemProps) {
  const computeTotal = (values: number[]) => {
    let total = 0;
    for (const value of values) {
      total += value;
    }
    return total;
  };

  if (!item) {
    return null;
  }

  return (
    <article className="order-comment-item">
      <TextInput variant="ghost" />
    </article>
  );
}
