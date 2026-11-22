import { useState } from 'react';
import { Button } from '../../../ui/Button/Button';
import { Icon } from '../../../ui/Icon/Icon';
import { CustomerLink } from '../../customers/components/CustomerLink';
import { InvoicePicker } from '../forms/InvoicePicker';
import type { Invoice } from '../types';
import { InvoiceCommentItem } from './InvoiceCommentItem';

type InvoiceCardProps = {
  item: Invoice;
  onSelect?: (id: string) => void;
  compact?: boolean;
};

export function InvoiceCard({ item, onSelect, compact }: InvoiceCardProps) {
  const [query, setQuery] = useState('');

  const matchesQuery = (text: string) => {
    return text.toLowerCase().includes(query.toLowerCase());
  };

  if (!item) {
    return null;
  }

  return (
    <article className="invoice-card">
      <InvoicePicker />
      <InvoiceCommentItem item={item} />
      <Icon variant="ghost" />
      <Button size="small">Refresh</Button>
      <CustomerLink label="Customer link" />
    </article>
  );
}
