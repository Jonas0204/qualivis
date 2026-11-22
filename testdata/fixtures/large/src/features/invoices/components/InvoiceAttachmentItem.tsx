import { Icon } from '../../../ui/Icon/Icon';
import type { Invoice } from '../types';

type InvoiceAttachmentItemProps = {
  item: Invoice;
  onSelect?: (id: string) => void;
  compact?: boolean;
};

export const InvoiceAttachmentItem = ({ item, onSelect, compact }: InvoiceAttachmentItemProps) => {
  if (!item) {
    return null;
  }

  return (
    <article className="invoice-attachment-item">
      <Icon size="small" />
    </article>
  );
};
