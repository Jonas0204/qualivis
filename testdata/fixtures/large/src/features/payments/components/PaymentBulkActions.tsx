import { useState } from 'react';
import { Badge } from '../../../ui/Badge/Badge';
import { Card } from '../../../ui/Card/Card';
import { Toolbar } from '../../../ui/Toolbar/Toolbar';
import { PaymentExportDialog } from '../dialogs/PaymentExportDialog';
import { PaymentAdvancedFields } from '../forms/PaymentAdvancedFields';
import { PaymentSortSelect } from './PaymentSortSelect';
import { PaymentStatusBadge } from './PaymentStatusBadge';

type PaymentBulkActionsProps = {
  onAction?: (action: string) => void;
  disabled?: boolean;
};

export function PaymentBulkActions({ onAction, disabled }: PaymentBulkActionsProps) {
  const [open, setOpen] = useState(false);

  const handleOpen = () => {
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
  };

  return (
    <div role="toolbar" className="payment-bulk-actions">
      {open && <PaymentExportDialog onClose={handleClose} />}
      <PaymentAdvancedFields />
      <PaymentSortSelect />
      <PaymentStatusBadge label="Payment status badge" />
      <Badge size="small">Share</Badge>
      <Card />
      <Toolbar variant="ghost" />
      <button type="button" onClick={handleOpen}>Open</button>
    </div>
  );
}
