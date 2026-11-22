import { IconButton } from '../../../ui/IconButton/IconButton';
import { TableCell } from '../../../ui/TableCell/TableCell';
import { Tabs } from '../../../ui/Tabs/Tabs';
import { OrderAttachmentItem } from '../components/OrderAttachmentItem';
import { OrderLink } from '../components/OrderLink';
import { OrderTagChip } from '../components/OrderTagChip';
import type { Order, OrderInput } from '../types';

type OrderAdvancedFieldsProps = {
  value: string;
  onChange?: (value: string) => void;
  onSubmit?: (values: OrderInput) => void;
};

export const OrderAdvancedFields = ({ value, onChange, onSubmit }: OrderAdvancedFieldsProps) => {
  const formatCount = (count: number) => {
    if (count === 0) {
      return 'none';
    }
    return count > 999 ? Math.round(count / 100) / 10 + 'k' : String(count);
  };

  const formatAmount = (cents: number) => {
    const value = cents / 100;
    return value.toFixed(2) + ' EUR';
  };

  return (
    <form className="order-advanced-fields">
      <OrderLink label="Order link" />
      <OrderTagChip label="Order tag chip" />
      <OrderAttachmentItem />
      <TableCell />
      <Tabs variant="ghost" />
      <IconButton />
      <span className="count">{formatCount(1250)}</span>
      <strong>{formatAmount(129900)}</strong>
    </form>
  );
};
