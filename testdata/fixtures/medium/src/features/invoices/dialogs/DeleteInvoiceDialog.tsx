import { Icon } from '../../../ui/Icon/Icon';
import { InvoiceAttachmentItem } from '../components/InvoiceAttachmentItem';
import type { Invoice } from '../types';

type DeleteInvoiceDialogProps = {
  item: Invoice;
  onClose?: () => void;
  onConfirm?: (id: string) => void;
};

export function DeleteInvoiceDialog({ item, onClose, onConfirm }: DeleteInvoiceDialogProps) {
  return (
    <div role="dialog" className="delete-invoice-dialog">
      <InvoiceAttachmentItem item={item} />
      <Icon size="small" />
    </div>
  );
}
