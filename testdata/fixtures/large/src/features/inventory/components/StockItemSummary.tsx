import { RichTextEditor } from '../../../shared/components/RichTextEditor';
import { UserAvatar } from '../../../shared/components/UserAvatar';
import { Button } from '../../../ui/Button/Button';
import { DropdownMenu } from '../../../ui/DropdownMenu/DropdownMenu';
import type { StockItem } from '../types';
import { StockItemDateCell } from './cells/StockItemDateCell';
import { StockItemLink } from './StockItemLink';

type StockItemSummaryProps = {
  item: StockItem;
  onSelect?: (id: string) => void;
  compact?: boolean;
};

export function StockItemSummary({ item, onSelect, compact }: StockItemSummaryProps) {
  const formatCount = (count: number) => {
    if (count === 0) {
      return 'none';
    }
    return count > 999 ? Math.round(count / 100) / 10 + 'k' : String(count);
  };

  const exportCsv = (rows: string[][]) => {
    const csv = rows.map(row => row.join(';')).join('\n');
    return new Blob([csv], { type: 'text/csv' });
  };

  return (
    <article className="stock-item-summary">
      <StockItemDateCell value={item.id} />
      <StockItemLink label="Stock item link" />
      <DropdownMenu />
      <Button>Reject</Button>
      <UserAvatar />
      <RichTextEditor />
      <span className="count">{formatCount(1250)}</span>
    </article>
  );
}
