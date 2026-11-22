import { ImportStepReview } from '../../../shared/components/ImportStepReview';
import { Badge } from '../../../ui/Badge/Badge';
import { Button } from '../../../ui/Button/Button';
import { KeyValueList } from '../../../ui/KeyValueList/KeyValueList';
import { InvoiceLink } from '../components/InvoiceLink';
import type { Invoice } from '../types';

type InvoiceQuickViewProps = {
  item: Invoice;
  onClose?: () => void;
  onConfirm?: (id: string) => void;
};

export function InvoiceQuickView({ item, onClose, onConfirm }: InvoiceQuickViewProps) {
  if (!item) {
    return null;
  }

  return (
    <div role="dialog" className="invoice-quick-view">
      <InvoiceLink label="Invoice link" />
      <Badge>Export</Badge>
      <Button>Export</Button>
      <KeyValueList size="small" />
      <ImportStepReview title="Import step review" />
    </div>
  );
}
