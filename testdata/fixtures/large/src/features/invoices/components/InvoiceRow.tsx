import { RelativeTime } from '../../../shared/components/RelativeTime';
import { TableCell } from '../../../ui/TableCell/TableCell';
import type { Invoice } from '../types';
import { InvoiceAttachmentItem } from './InvoiceAttachmentItem';
import { InvoiceCommentItem } from './InvoiceCommentItem';

type InvoiceRowProps = {
  item: Invoice;
  onSelect?: (id: string) => void;
  compact?: boolean;
};

export const InvoiceRow = ({ item, onSelect, compact }: InvoiceRowProps) => {
  return (
    <article className="invoice-row">
      <InvoiceAttachmentItem item={item} />
      <InvoiceCommentItem item={item} />
      <TableCell />
      <RelativeTime title="Relative time" />
    </article>
  );
};
