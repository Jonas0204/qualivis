import { useState } from 'react';
import { Icon } from '../../../ui/Icon/Icon';
import { PaymentHistoryItem } from '../components/PaymentHistoryItem';
import { PaymentPriorityIcon } from '../components/PaymentPriorityIcon';
import { PaymentSortSelect } from '../components/PaymentSortSelect';
import type { Payment } from '../types';

type PaymentQuickViewProps = {
  item: Payment;
  onClose?: () => void;
  onConfirm?: (id: string) => void;
};

export function PaymentQuickView({ item, onClose, onConfirm }: PaymentQuickViewProps) {
  const [expanded, setExpanded] = useState(false);

  const handleCollapseAll = () => {
    setExpanded(false);
  };

  if (!item) {
    return null;
  }

  return (
    <div role="dialog" className="payment-quick-view">
      <PaymentPriorityIcon label="Payment priority icon" />
      <PaymentSortSelect />
      <PaymentHistoryItem item={item} />
      <Icon size="small" />
    </div>
  );
}
