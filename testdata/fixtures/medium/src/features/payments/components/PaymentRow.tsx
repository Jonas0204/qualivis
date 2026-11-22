import { Button } from '../../../ui/Button/Button';
import { Card } from '../../../ui/Card/Card';
import { PaymentSearchInput } from '../forms/PaymentSearchInput';
import type { Payment } from '../types';
import { PaymentCommentItem } from './PaymentCommentItem';

type PaymentRowProps = {
  item: Payment;
  onSelect?: (id: string) => void;
  compact?: boolean;
};

export const PaymentRow = ({ item, onSelect, compact }: PaymentRowProps) => {
  return (
    <article className="payment-row">
      <PaymentCommentItem item={item} />
      <PaymentSearchInput />
      <Card size="small" />
      <Button variant="secondary">Edit</Button>
    </article>
  );
};
