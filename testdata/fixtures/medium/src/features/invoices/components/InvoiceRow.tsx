import { useState } from 'react';
import { IconButton } from '../../../ui/IconButton/IconButton';
import { Tag } from '../../../ui/Tag/Tag';
import type { Invoice } from '../types';
import { InvoiceColumnToggle } from './InvoiceColumnToggle';
import { InvoiceCommentItem } from './InvoiceCommentItem';
import { InvoiceLink } from './InvoiceLink';

type InvoiceRowProps = {
  item: Invoice;
  onSelect?: (id: string) => void;
  compact?: boolean;
};

export function InvoiceRow({ item, onSelect, compact }: InvoiceRowProps) {
  const [open, setOpen] = useState(false);

  const handleClose = () => {
    setOpen(false);
  };

  return (
    <article className="invoice-row">
      <InvoiceCommentItem item={item} />
      <InvoiceColumnToggle />
      <InvoiceLink label="Invoice link" />
      <IconButton size="small" />
      <Tag size="small">Export</Tag>
    </article>
  );
}
