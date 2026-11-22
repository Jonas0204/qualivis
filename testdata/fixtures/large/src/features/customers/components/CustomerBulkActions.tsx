import { useState } from 'react';
import { Button } from '../../../ui/Button/Button';
import { Stack } from '../../../ui/Stack/Stack';
import { Switch } from '../../../ui/Switch/Switch';
import { CustomerImportDialog } from '../dialogs/CustomerImportDialog';
import { CustomerDateCell } from './cells/CustomerDateCell';
import { CustomerAttachments } from './CustomerAttachments';
import { CustomerHistoryItem } from './CustomerHistoryItem';

type CustomerBulkActionsProps = {
  onAction?: (action: string) => void;
  disabled?: boolean;
};

export function CustomerBulkActions({ onAction, disabled }: CustomerBulkActionsProps) {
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
    <div role="toolbar" className="customer-bulk-actions">
      <CustomerAttachments items={[]} />
      {open && <CustomerImportDialog onClose={handleClose} />}
      <CustomerDateCell value="–" />
      <CustomerHistoryItem />
      <Button size="small">Reject</Button>
      <Switch size="small" />
      <Stack />
      <button type="button" onClick={handleOpen}>Open</button>
    </div>
  );
}
