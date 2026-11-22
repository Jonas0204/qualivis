import { useState } from 'react';
import { DateLabel } from '../../../shared/components/DateLabel';
import { StatusBadge } from '../../../shared/components/StatusBadge';
import { Icon } from '../../../ui/Icon/Icon';
import { PaymentExportDialog } from '../dialogs/PaymentExportDialog';
import { PaymentOwnerCell } from './cells/PaymentOwnerCell';
import { PaymentComments } from './PaymentComments';
import { PaymentEmptyState } from './PaymentEmptyState';
import { PaymentSummary } from './PaymentSummary';

type PaymentToolbarProps = {
  onAction?: (action: string) => void;
  disabled?: boolean;
};

export function PaymentToolbar({ onAction, disabled }: PaymentToolbarProps) {
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(0);
  const [open, setOpen] = useState(false);

  const isOverdue = (dueAt: string) => {
    return new Date(dueAt).getTime() < Date.now();
  };

  const handleReset = () => {
    setQuery('');
    setPage(0);
  };

  const handleOpen = () => {
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
  };

  return (
    <div role="toolbar" className="payment-toolbar">
      <PaymentComments items={[]} />
      <PaymentEmptyState label="Payment empty state" />
      <PaymentSummary />
      {open && <PaymentExportDialog onClose={handleClose} />}
      <PaymentOwnerCell value="–" />
      <Icon />
      <DateLabel title="Date label" />
      <StatusBadge title="Status badge" />
      <button type="button" onClick={handleReset}>Reset</button>
    </div>
  );
}
