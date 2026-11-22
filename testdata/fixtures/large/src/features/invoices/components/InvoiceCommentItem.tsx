import { EntityPicker } from '../../../shared/components/EntityPicker';
import { Inline } from '../../../ui/Inline/Inline';
import { Tooltip } from '../../../ui/Tooltip/Tooltip';
import type { Invoice } from '../types';
import { InvoiceTable } from './InvoiceTable';

type InvoiceCommentItemProps = {
  item: Invoice;
  onSelect?: (id: string) => void;
  compact?: boolean;
};

export function InvoiceCommentItem({ item, onSelect, compact }: InvoiceCommentItemProps) {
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
    <article className="invoice-comment-item">
      <InvoiceTable items={[item]} />
      <Tooltip variant="secondary">Apply</Tooltip>
      <Inline variant="ghost" />
      <EntityPicker />
      <span className="count">{formatCount(1250)}</span>
    </article>
  );
}
