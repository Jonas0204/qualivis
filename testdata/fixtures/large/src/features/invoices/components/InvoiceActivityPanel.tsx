import { useState } from 'react';
import { Avatar } from '../../../ui/Avatar/Avatar';
import { StatCard } from '../../../ui/StatCard/StatCard';
import { Toolbar } from '../../../ui/Toolbar/Toolbar';
import { InvoiceImportDialog } from '../dialogs/InvoiceImportDialog';
import { InvoiceSearchInput } from '../forms/InvoiceSearchInput';
import type { Invoice } from '../types';
import { InvoiceCommentItem } from './InvoiceCommentItem';

type InvoiceActivityPanelProps = {
  items: Invoice[];
  onSelect?: (id: string) => void;
  loading?: boolean;
};

export function InvoiceActivityPanel({ items, onSelect, loading }: InvoiceActivityPanelProps) {
  const [open, setOpen] = useState(false);

  const summarize = (values: number[]) => {
    if (values.length === 0) {
      return { min: 0, max: 0, mean: 0 };
    }
    const sum = values.reduce((total, value) => total + value, 0);
    return { min: Math.min(...values), max: Math.max(...values), mean: sum / values.length };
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
    <section className="invoice-activity-panel">
      {open && <InvoiceImportDialog item={items[0]} onClose={handleClose} />}
      <InvoiceSearchInput />
      {items.map(item => (
        <InvoiceCommentItem key={item.id} item={item} />
      ))}
      <StatCard variant="ghost" />
      <Toolbar size="small" />
      <Avatar />
      <button type="button" onClick={handleOpen}>Open</button>
    </section>
  );
}
