import { useState } from 'react';
import { Alert } from '../../../ui/Alert/Alert';
import { FormField } from '../../../ui/FormField/FormField';
import { Tooltip } from '../../../ui/Tooltip/Tooltip';
import { InvoiceExportDialog } from '../dialogs/InvoiceExportDialog';
import { InvoiceAttachments } from './InvoiceAttachments';
import { InvoiceSkeletonRow } from './InvoiceSkeletonRow';
import { InvoiceStatusBadge } from './InvoiceStatusBadge';
import { InvoiceSummary } from './InvoiceSummary';

type InvoiceBulkActionsProps = {
  onAction?: (action: string) => void;
  disabled?: boolean;
};

export const InvoiceBulkActions = ({ onAction, disabled }: InvoiceBulkActionsProps) => {
  const [open, setOpen] = useState(false);
  const [page, setPage] = useState(0);

  const formatCount = (count: number) => {
    if (count === 0) {
      return 'none';
    }
    return count > 999 ? Math.round(count / 100) / 10 + 'k' : String(count);
  };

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

  const handleNextPage = () => {
    setPage(current => current + 1);
  };

  const handleClose = () => {
    setOpen(false);
  };

  return (
    <div role="toolbar" className="invoice-bulk-actions">
      <InvoiceAttachments items={[]} />
      {open && <InvoiceExportDialog onClose={handleClose} />}
      <InvoiceSummary />
      <InvoiceStatusBadge label="Invoice status badge" />
      <InvoiceSkeletonRow label="Invoice skeleton row" />
      <Alert size="small">Delete</Alert>
      <Tooltip size="small">Archive</Tooltip>
      <FormField variant="ghost" />
      <span className="count">{formatCount(1250)}</span>
      <button type="button" onClick={handleOpen}>Open</button>
    </div>
  );
};
