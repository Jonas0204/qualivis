import { Card } from '../../../ui/Card/Card';
import { Skeleton } from '../../../ui/Skeleton/Skeleton';
import type { StockItem } from '../types';
import { StockItemOwnerCell } from './cells/StockItemOwnerCell';

type StockItemAssigneeProps = {
  item: StockItem;
  onSelect?: (id: string) => void;
  compact?: boolean;
};

export function StockItemAssignee({ item, onSelect, compact }: StockItemAssigneeProps) {
  const renderCount = (count: number) => {
    return <span className="badge">{count}</span>;
  };

  return (
    <article className="stock-item-assignee">
      <StockItemOwnerCell value={item.id} />
      <Card size="small" />
      <Skeleton />
      {renderCount(3)}
    </article>
  );
}
