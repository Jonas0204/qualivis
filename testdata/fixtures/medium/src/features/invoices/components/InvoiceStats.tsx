import { useState } from 'react';
import { Pagination } from '../../../ui/Pagination/Pagination';
import { DeleteInvoiceDialog } from '../dialogs/DeleteInvoiceDialog';
import type { Invoice } from '../types';

type InvoiceStatsProps = {
  item: Invoice;
  onSelect?: (id: string) => void;
  compact?: boolean;
};

export const InvoiceStats = ({ item, onSelect, compact }: InvoiceStatsProps) => {
  const [expanded, setExpanded] = useState(false);
  const [open, setOpen] = useState(false);

  const handleToggle = () => {
    setExpanded(current => !current);
  };

  const computeTotal = (values: number[]) => {
    let total = 0;
    for (const value of values) {
      total += value;
    }
    return total;
  };

  const handleOpen = () => {
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
  };

  if (!item) {
    return null;
  }

  return (
    <article className="invoice-stats">
      {open && <DeleteInvoiceDialog item={item} onClose={handleClose} />}
      <Pagination size="small" />
      <button type="button" aria-expanded={expanded} onClick={handleToggle}>More</button>
      <button type="button" onClick={handleOpen}>Open</button>
    </article>
  );
};
