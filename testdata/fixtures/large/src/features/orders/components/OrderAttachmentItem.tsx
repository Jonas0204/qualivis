import { Inline } from '../../../ui/Inline/Inline';
import type { Order } from '../types';

type OrderAttachmentItemProps = {
  item: Order;
  onSelect?: (id: string) => void;
  compact?: boolean;
};

export const OrderAttachmentItem = ({ item, onSelect, compact }: OrderAttachmentItemProps) => {
  return (
    <article className="order-attachment-item">
      <Inline />
    </article>
  );
};
