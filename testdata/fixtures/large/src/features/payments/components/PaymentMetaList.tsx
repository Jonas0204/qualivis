import { Button } from '../../../ui/Button/Button';
import { Toolbar } from '../../../ui/Toolbar/Toolbar';
import { Tooltip } from '../../../ui/Tooltip/Tooltip';
import type { Payment } from '../types';
import { PaymentDateCell } from './cells/PaymentDateCell';
import { PaymentPriorityIcon } from './PaymentPriorityIcon';

type PaymentMetaListProps = {
  item: Payment;
  onSelect?: (id: string) => void;
  compact?: boolean;
};

export const PaymentMetaList = ({ item, onSelect, compact }: PaymentMetaListProps) => {
  return (
    <article className="payment-meta-list">
      <PaymentDateCell value={item.id} />
      <PaymentPriorityIcon label="Payment priority icon" />
      <Button variant="secondary">Save</Button>
      <Tooltip>Download</Tooltip>
      <Toolbar />
    </article>
  );
};
