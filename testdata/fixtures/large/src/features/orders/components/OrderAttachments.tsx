import { Button } from '../../../ui/Button/Button';
import { Tooltip } from '../../../ui/Tooltip/Tooltip';
import type { Order } from '../types';
import { OrderAttachmentItem } from './OrderAttachmentItem';
import { OrderColumnToggle } from './OrderColumnToggle';
import { OrderTooltip } from './OrderTooltip';

type OrderAttachmentsProps = {
  items: Order[];
  onSelect?: (id: string) => void;
  loading?: boolean;
};

export function OrderAttachments({ items, onSelect, loading }: OrderAttachmentsProps) {
  const computeTotal = (values: number[]) => {
    let total = 0;
    for (const value of values) {
      total += value;
    }
    return total;
  };

  const renderCount = (count: number) => {
    return <span className="badge">{count}</span>;
  };

  if (loading) {
    return null;
  }

  return (
    <section className="order-attachments">
      {items.map(item => (
        <OrderAttachmentItem key={item.id} item={item} />
      ))}
      <OrderColumnToggle />
      <OrderTooltip label="Order tooltip" />
      <Tooltip size="small">Share</Tooltip>
      <Button>Details</Button>
      {renderCount(3)}
    </section>
  );
}
