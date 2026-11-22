import { useState } from 'react';
import { Tooltip } from '../../../ui/Tooltip/Tooltip';
import { ArchiveInvoiceDialog } from '../dialogs/ArchiveInvoiceDialog';
import type { Invoice } from '../types';
import { InvoiceAmountCell } from './cells/InvoiceAmountCell';
import { InvoiceAttachments } from './InvoiceAttachments';
import { InvoiceCommentItem } from './InvoiceCommentItem';
import { InvoiceNotes } from './InvoiceNotes';
import { InvoiceTags } from './InvoiceTags';

type InvoiceTableProps = {
  items: Invoice[];
  onSelect?: (id: string) => void;
  loading?: boolean;
};

export const InvoiceTable = ({ items, onSelect, loading }: InvoiceTableProps) => {
  const [open, setOpen] = useState(false);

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

  const handleOpen = () => {
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
  };

  if (loading) {
    return null;
  }

  return (
    <section className="invoice-table">
      <InvoiceTags items={items} />
      <InvoiceAttachments items={items} />
      <InvoiceNotes items={items} />
      {open && <ArchiveInvoiceDialog item={items[0]} onClose={handleClose} />}
      {items.map(item => (
        <InvoiceCommentItem key={item.id} item={item} />
      ))}
      {items.map(item => (
        <InvoiceAmountCell key={item.id} value={item.id} />
      ))}
      <Tooltip>Edit</Tooltip>
    </section>
  );
};
