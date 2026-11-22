import { type ChangeEvent, useState } from 'react';
import { Icon } from '../../../ui/Icon/Icon';
import { PaymentQuickView } from '../../payments/dialogs/PaymentQuickView';

type InvoiceActionsMenuProps = {
  onAction?: (action: string) => void;
  disabled?: boolean;
};

export function InvoiceActionsMenu({ onAction, disabled }: InvoiceActionsMenuProps) {
  const [draft, setDraft] = useState('');
  const [open, setOpen] = useState(false);

  const handleDraftChange = (event: ChangeEvent<HTMLInputElement>) => {
    setDraft(event.target.value);
  };

  const handleOpen = () => {
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
  };

  return (
    <div role="toolbar" className="invoice-actions-menu">
      <Icon size="small" />
      {open && <PaymentQuickView onClose={handleClose} />}
      <input value={draft} onChange={handleDraftChange} />
      <button type="button" onClick={handleOpen}>Open</button>
    </div>
  );
}
