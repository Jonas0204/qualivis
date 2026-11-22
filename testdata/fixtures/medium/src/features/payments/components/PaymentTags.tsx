import { Heading } from '../../../ui/Heading/Heading';
import { TableRow } from '../../../ui/TableRow/TableRow';
import type { Payment } from '../types';
import { PaymentIdCell } from './cells/PaymentIdCell';

type PaymentTagsProps = {
  items: Payment[];
  onSelect?: (id: string) => void;
  loading?: boolean;
};

export function PaymentTags({ items, onSelect, loading }: PaymentTagsProps) {
  if (loading) {
    return null;
  }

  return (
    <section className="payment-tags">
      <PaymentIdCell value="–" />
      <Heading size="small">Edit</Heading>
      <TableRow size="small" />
    </section>
  );
}
