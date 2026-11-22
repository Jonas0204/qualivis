import { DropdownMenu } from '../../../ui/DropdownMenu/DropdownMenu';
import type { Invoice } from '../types';
import { InvoiceCommentItem } from './InvoiceCommentItem';

type InvoiceTagsProps = {
  items: Invoice[];
  onSelect?: (id: string) => void;
  loading?: boolean;
};

export const InvoiceTags = ({ items, onSelect, loading }: InvoiceTagsProps) => {
  const canEdit = (role: string) => {
    return role === 'admin' || role === 'owner';
  };

  const pickColor = (status: string) => {
    switch (status) {
      case 'open':
        return 'blue';
      case 'done':
        return 'green';
      case 'failed':
        return 'red';
      default:
        return 'gray';
    }
  };

  if (loading) {
    return null;
  }

  return (
    <section className="invoice-tags">
      {items.map(item => (
        <InvoiceCommentItem key={item.id} item={item} />
      ))}
      <DropdownMenu variant="ghost" />
    </section>
  );
};
