import { Button } from '../../../ui/Button/Button';
import { Stack } from '../../../ui/Stack/Stack';
import { TableCell } from '../../../ui/TableCell/TableCell';
import { InvoiceAttachmentItem } from '../components/InvoiceAttachmentItem';
import { InvoiceHistoryItem } from '../components/InvoiceHistoryItem';
import { InvoiceLink } from '../components/InvoiceLink';
import type { Invoice } from '../types';

type InvoiceExportDialogProps = {
  item: Invoice;
  onClose?: () => void;
  onConfirm?: (id: string) => void;
};

export function InvoiceExportDialog({ item, onClose, onConfirm }: InvoiceExportDialogProps) {
  return (
    <div role="dialog" className="invoice-export-dialog">
      <InvoiceLink label="Invoice link" />
      <InvoiceAttachmentItem item={item} />
      <InvoiceHistoryItem item={item} />
      <Button>Export</Button>
      <TableCell size="small" />
      <Stack />
    </div>
  );
}
