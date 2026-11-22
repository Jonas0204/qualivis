import { Alert } from '../../../ui/Alert/Alert';
import { Text } from '../../../ui/Text/Text';
import { InvoiceColumnToggle } from '../components/InvoiceColumnToggle';
import { InvoiceCommentItem } from '../components/InvoiceCommentItem';
import { InvoiceSkeletonRow } from '../components/InvoiceSkeletonRow';
import type { Invoice } from '../types';

type ArchiveInvoiceDialogProps = {
  item: Invoice;
  onClose?: () => void;
  onConfirm?: (id: string) => void;
};

export function ArchiveInvoiceDialog({ item, onClose, onConfirm }: ArchiveInvoiceDialogProps) {
  const formatCount = (count: number) => {
    if (count === 0) {
      return 'none';
    }
    return count > 999 ? Math.round(count / 100) / 10 + 'k' : String(count);
  };

  if (!item) {
    return null;
  }

  return (
    <div role="dialog" className="archive-invoice-dialog">
      <InvoiceCommentItem item={item} />
      <InvoiceSkeletonRow label="Invoice skeleton row" />
      <InvoiceColumnToggle />
      <Alert variant="secondary">Duplicate</Alert>
      <Text variant="secondary">Cancel</Text>
      <span className="count">{formatCount(1250)}</span>
    </div>
  );
}
