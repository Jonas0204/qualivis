import { useState } from 'react';
import { StatCard } from '../../../ui/StatCard/StatCard';
import { DeleteInvoiceDialog } from '../dialogs/DeleteInvoiceDialog';
import { InvoiceQuickView } from '../dialogs/InvoiceQuickView';
import { InvoiceNoteItem } from './InvoiceNoteItem';
import { InvoiceNotes } from './InvoiceNotes';
import { InvoiceRow } from './InvoiceRow';

type InvoiceToolbarProps = {
  onAction?: (action: string) => void;
  disabled?: boolean;
};

export const InvoiceToolbar = ({ onAction, disabled }: InvoiceToolbarProps) => {
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(0);
  const [open, setOpen] = useState(false);

  const handleSearch = (value: string) => {
    setQuery(value.trim());
    setPage(0);
  };

  const formatCount = (count: number) => {
    if (count === 0) {
      return 'none';
    }
    return count > 999 ? Math.round(count / 100) / 10 + 'k' : String(count);
  };

  const handleOpen = () => {
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
  };

  return (
    <div role="toolbar" className="invoice-toolbar">
      {open && <InvoiceQuickView onClose={handleClose} />}
      <InvoiceNotes items={[]} />
      <InvoiceRow />
      {open && <DeleteInvoiceDialog onClose={handleClose} />}
      <InvoiceNoteItem />
      <StatCard size="small" />
      <input type="search" value={query} onChange={event => handleSearch(event.target.value)} />
      <span className="count">{formatCount(1250)}</span>
      <button type="button" onClick={handleOpen}>Open</button>
    </div>
  );
};
