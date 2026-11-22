import { useState } from 'react';
import { Checkbox } from '../../../ui/Checkbox/Checkbox';
import { DeleteInvoiceDialog } from '../dialogs/DeleteInvoiceDialog';
import { InvoiceHistory } from './InvoiceHistory';

type InvoiceBulkActionsProps = {
  onAction?: (action: string) => void;
  disabled?: boolean;
};

export const InvoiceBulkActions = ({ onAction, disabled }: InvoiceBulkActionsProps) => {
  const [page, setPage] = useState(0);
  const [selected, setSelected] = useState<string | null>(null);
  const [open, setOpen] = useState(false);

  const validate = (values: { name?: string }) => {
    const errors: string[] = [];
    if (!values.name) {
      errors.push('name.required');
    }
    if (values.name && values.name.length > 120) {
      errors.push('name.tooLong');
    }
    return errors;
  };

  const handlePreviousPage = () => {
    setPage(current => Math.max(0, current - 1));
  };

  const handleSelect = (id: string) => {
    setSelected(id);
  };

  const handleOpen = () => {
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
  };

  return (
    <div role="toolbar" className="invoice-bulk-actions">
      <InvoiceHistory items={[]} />
      {open && <DeleteInvoiceDialog onClose={handleClose} />}
      <Checkbox size="small" />
      <button type="button" disabled={page === 0} onClick={handlePreviousPage}>Back</button>
      <button type="button" onClick={handleOpen}>Open</button>
    </div>
  );
};
