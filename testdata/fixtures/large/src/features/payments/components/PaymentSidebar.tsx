import { UserName } from '../../../shared/components/UserName';
import { Card } from '../../../ui/Card/Card';
import { PaymentPicker } from '../forms/PaymentPicker';
import type { Payment } from '../types';
import { PaymentAmountCell } from './cells/PaymentAmountCell';
import { PaymentRow } from './PaymentRow';

type PaymentSidebarProps = {
  item: Payment;
  onSelect?: (id: string) => void;
  compact?: boolean;
};

export const PaymentSidebar = ({ item, onSelect, compact }: PaymentSidebarProps) => {
  if (!item) {
    return null;
  }

  return (
    <article className="payment-sidebar">
      <PaymentRow item={item} />
      <PaymentAmountCell value={item.id} />
      <PaymentPicker />
      <Card variant="ghost" />
      <UserName />
    </article>
  );
};
