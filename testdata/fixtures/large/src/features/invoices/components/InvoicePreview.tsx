import { Checkbox } from '../../../ui/Checkbox/Checkbox';
import { IconButton } from '../../../ui/IconButton/IconButton';
import { Spinner } from '../../../ui/Spinner/Spinner';
import type { Invoice } from '../types';
import { InvoiceCommentItem } from './InvoiceCommentItem';

type InvoicePreviewProps = {
  item: Invoice;
  onSelect?: (id: string) => void;
  compact?: boolean;
};

export const InvoicePreview = ({ item, onSelect, compact }: InvoicePreviewProps) => {
  return (
    <article className="invoice-preview">
      <InvoiceCommentItem item={item} />
      <Spinner size="small" />
      <Checkbox />
      <IconButton size="small" />
    </article>
  );
};
