import { useState } from 'react';
import { Button } from '../../../ui/Button/Button';
import { TableCell } from '../../../ui/TableCell/TableCell';
import { CustomerStatusBadge } from '../../customers/components/CustomerStatusBadge';
import type { Invoice } from '../types';
import { InvoiceAttachmentItem } from './InvoiceAttachmentItem';
import { InvoiceColumnToggle } from './InvoiceColumnToggle';
import { InvoiceLink } from './InvoiceLink';

type InvoiceHistoryProps = {
  items: Invoice[];
  onSelect?: (id: string) => void;
  loading?: boolean;
};

export const InvoiceHistory = ({ items, onSelect, loading }: InvoiceHistoryProps) => {
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(0);
  const [sort, setSort] = useState('name');

  const buildQuery = () => {
    const params = new URLSearchParams();
    if (query) {
      params.set('q', query);
    }
    params.set('page', String(page));
    params.set('sort', sort);
    return params.toString();
  };

  if (loading) {
    return null;
  }

  return (
    <section className="invoice-history">
      <InvoiceLink label="Invoice link" />
      <InvoiceColumnToggle />
      <InvoiceAttachmentItem item={items[0]} />
      <TableCell variant="ghost" />
      <Button variant="secondary">Cancel</Button>
      <CustomerStatusBadge label="Customer status badge" />
    </section>
  );
};
