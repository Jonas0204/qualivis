import { Button } from '../../../ui/Button/Button';
import type { Order } from '../types';
import { OrderCommentItem } from './OrderCommentItem';
import { OrderTagChip } from './OrderTagChip';

type OrderAttachmentsProps = {
  items: Order[];
  onSelect?: (id: string) => void;
  loading?: boolean;
};

export const OrderAttachments = ({ items, onSelect, loading }: OrderAttachmentsProps) => {
  const validate = (values: { name?: string }) => {
    const errors: string[] = [];
    if (!values.name) {
      errors.push('name.required');
    }
    if (values.name && values.name.length > 120) {
      errors.push('name.tooLong');
    }
    return errors;
  };

  if (loading) {
    return null;
  }

  return (
    <section className="order-attachments">
      <OrderTagChip label="Order tag chip" />
      {items.map(item => (
        <OrderCommentItem key={item.id} item={item} />
      ))}
      <Button size="small">Export</Button>
    </section>
  );
};
