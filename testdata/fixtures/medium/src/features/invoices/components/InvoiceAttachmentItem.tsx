import { useState } from 'react';
import { Stack } from '../../../ui/Stack/Stack';
import type { Invoice } from '../types';

type InvoiceAttachmentItemProps = {
  item: Invoice;
  onSelect?: (id: string) => void;
  compact?: boolean;
};

export const InvoiceAttachmentItem = ({ item, onSelect, compact }: InvoiceAttachmentItemProps) => {
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(0);
  const [sort, setSort] = useState('name');
  const [open, setOpen] = useState(false);

  const buildQuery = () => {
    const params = new URLSearchParams();
    if (query) {
      params.set('q', query);
    }
    params.set('page', String(page));
    params.set('sort', sort);
    return params.toString();
  };

  const renderCount = (count: number) => {
    return <span className="badge">{count}</span>;
  };

  const handleClose = () => {
    setOpen(false);
  };

  if (!item) {
    return null;
  }

  return (
    <article className="invoice-attachment-item">
      <Stack variant="ghost" />
    </article>
  );
};
