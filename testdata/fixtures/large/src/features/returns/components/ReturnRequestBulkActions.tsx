import { useState } from 'react';
import { Button } from '../../../ui/Button/Button';
import { Menu } from '../../../ui/Menu/Menu';
import { Text } from '../../../ui/Text/Text';
import { OrderStatusBadge } from '../../orders/components/OrderStatusBadge';
import { DeleteReturnRequestDialog } from '../dialogs/DeleteReturnRequestDialog';
import { ReturnRequestImportDialog } from '../dialogs/ReturnRequestImportDialog';
import { ReturnRequestSortSelect } from './ReturnRequestSortSelect';

type ReturnRequestBulkActionsProps = {
  onAction?: (action: string) => void;
  disabled?: boolean;
};

export function ReturnRequestBulkActions({ onAction, disabled }: ReturnRequestBulkActionsProps) {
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

  return (
    <div role="toolbar" className="return-request-bulk-actions">
      {open && <ReturnRequestImportDialog onClose={handleClose} />}
      {open && <DeleteReturnRequestDialog onClose={handleClose} />}
      <ReturnRequestSortSelect />
      <Menu variant="ghost" />
      <Button size="small">Send</Button>
      <Text size="small">Reject</Text>
      <OrderStatusBadge label="Order status badge" />
      <button type="button" onClick={handleOpen}>Open</button>
    </div>
  );
}
