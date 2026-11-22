import { useState } from 'react';
import { FormField } from '../../../ui/FormField/FormField';
import { Table } from '../../../ui/Table/Table';
import { Tooltip } from '../../../ui/Tooltip/Tooltip';
import type { Payment } from '../types';
import { PaymentIdCell } from './cells/PaymentIdCell';
import { PaymentOwnerCell } from './cells/PaymentOwnerCell';

type PaymentHistoryProps = {
  items: Payment[];
  onSelect?: (id: string) => void;
  loading?: boolean;
};

export function PaymentHistory({ items, onSelect, loading }: PaymentHistoryProps) {
  const [expanded, setExpanded] = useState(false);

  const handleCollapseAll = () => {
    setExpanded(false);
  };

  if (loading) {
    return null;
  }

  return (
    <section className="payment-history">
      <PaymentIdCell value="–" />
      {items.map(item => (
        <PaymentOwnerCell key={item.id} value={item.id} />
      ))}
      <FormField size="small" />
      <Tooltip variant="secondary">Send</Tooltip>
      <Table variant="ghost" />
    </section>
  );
}
