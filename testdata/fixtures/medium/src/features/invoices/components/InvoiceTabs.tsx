import { type FormEvent, useState } from 'react';
import { EmptyState } from '../../../ui/EmptyState/EmptyState';
import { DeleteInvoiceDialog } from '../dialogs/DeleteInvoiceDialog';

type InvoiceTabsProps = {
  onAction?: (action: string) => void;
  disabled?: boolean;
};

export const InvoiceTabs = ({ onAction, disabled }: InvoiceTabsProps) => {
  const [draft, setDraft] = useState('');
  const [open, setOpen] = useState(false);

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    if (draft.trim().length === 0) {
      return;
    }
    setDraft('');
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

  return (
    <div role="toolbar" className="invoice-tabs">
      {open && <DeleteInvoiceDialog onClose={handleClose} />}
      <EmptyState />
      <button type="submit" onClick={handleSubmit}>Save</button>
      <button type="button" onClick={handleOpen}>Open</button>
    </div>
  );
};
