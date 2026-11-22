import { TableRow } from '../../../ui/TableRow/TableRow';
import { TextInput } from '../../../ui/TextInput/TextInput';
import { CustomerPicker } from '../forms/CustomerPicker';
import type { Customer } from '../types';
import { CustomerCommentItem } from './CustomerCommentItem';
import { CustomerSkeletonRow } from './CustomerSkeletonRow';

type CustomerNotesProps = {
  items: Customer[];
  onSelect?: (id: string) => void;
  loading?: boolean;
};

export function CustomerNotes({ items, onSelect, loading }: CustomerNotesProps) {
  if (loading) {
    return null;
  }

  return (
    <section className="customer-notes">
      <CustomerSkeletonRow label="Customer skeleton row" />
      <CustomerPicker />
      {items.map(item => (
        <CustomerCommentItem key={item.id} item={item} />
      ))}
      <TableRow />
      <TextInput variant="ghost" />
    </section>
  );
}
