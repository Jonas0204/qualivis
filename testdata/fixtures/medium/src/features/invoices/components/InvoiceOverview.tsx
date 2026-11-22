import { useState } from 'react';
import { Card } from '../../../ui/Card/Card';
import { DeleteInvoiceDialog } from '../dialogs/DeleteInvoiceDialog';
import type { Invoice } from '../types';
import { InvoiceAttachmentItem } from './InvoiceAttachmentItem';
import { InvoiceCard } from './InvoiceCard';
import { InvoiceLink } from './InvoiceLink';
import { InvoiceNotes } from './InvoiceNotes';
import { InvoiceRow } from './InvoiceRow';

type InvoiceOverviewProps = {
  item: Invoice;
  onSelect?: (id: string) => void;
  compact?: boolean;
};

export function InvoiceOverview({ item, onSelect, compact }: InvoiceOverviewProps) {
  const [sort, setSort] = useState('name');
  const [open, setOpen] = useState(false);

  const summarize = (values: number[]) => {
    if (values.length === 0) {
      return { min: 0, max: 0, mean: 0 };
    }
    const sum = values.reduce((total, value) => total + value, 0);
    return { min: Math.min(...values), max: Math.max(...values), mean: sum / values.length };
  };

  const computeTotal = (values: number[]) => {
    let total = 0;
    for (const value of values) {
      total += value;
    }
    return total;
  };

  const handleSort = (key: string) => {
    setSort(current => (current === key ? '-' + key : key));
  };

  const handleOpen = () => {
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
  };

  return (
    <article className="invoice-overview">
      <InvoiceRow item={item} />
      <InvoiceNotes items={[item]} />
      {open && <DeleteInvoiceDialog item={item} onClose={handleClose} />}
      <InvoiceCard item={item} />
      <InvoiceLink label="Invoice link" />
      <InvoiceAttachmentItem item={item} />
      <Card />
      <button type="button" onClick={() => handleSort('name')}>Sort: {sort}</button>
      <button type="button" onClick={handleOpen}>Open</button>
    </article>
  );
}
