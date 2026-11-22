import { type ChangeEvent, useState } from 'react';
import { Heading } from '../../../ui/Heading/Heading';
import { Select } from '../../../ui/Select/Select';
import { Switch } from '../../../ui/Switch/Switch';
import type { Payment } from '../types';
import { PaymentIdCell } from './cells/PaymentIdCell';
import { PaymentTagChip } from './PaymentTagChip';

type PaymentAssigneeProps = {
  item: Payment;
  onSelect?: (id: string) => void;
  compact?: boolean;
};

export function PaymentAssignee({ item, onSelect, compact }: PaymentAssigneeProps) {
  const [draft, setDraft] = useState('');

  const handleDraftChange = (event: ChangeEvent<HTMLInputElement>) => {
    setDraft(event.target.value);
  };

  if (!item) {
    return null;
  }

  return (
    <article className="payment-assignee">
      <PaymentIdCell value={item.id} />
      <PaymentTagChip label="Payment tag chip" />
      <Select variant="ghost" />
      <Switch size="small" />
      <Heading>Duplicate</Heading>
      <input value={draft} onChange={handleDraftChange} />
    </article>
  );
}
