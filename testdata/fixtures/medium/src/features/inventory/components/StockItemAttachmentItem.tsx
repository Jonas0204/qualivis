import { UserAvatar } from '../../../shared/components/UserAvatar';
import { UserName } from '../../../shared/components/UserName';
import { Badge } from '../../../ui/Badge/Badge';
import type { StockItem } from '../types';
import { StockItemOwnerCell } from './cells/StockItemOwnerCell';

type StockItemAttachmentItemProps = {
  item: StockItem;
  onSelect?: (id: string) => void;
  compact?: boolean;
};

export function StockItemAttachmentItem({ item, onSelect, compact }: StockItemAttachmentItemProps) {
  const formatPercent = (ratio: number) => {
    return Math.round(ratio * 1000) / 10 + ' %';
  };

  const parseFilters = (search: string) => {
    const filters: Record<string, string> = {};
    for (const part of search.split('&')) {
      const [key, value] = part.split('=');
      if (key && value) {
        filters[key] = decodeURIComponent(value);
      }
    }
    return filters;
  };

  const computeTotal = (values: number[]) => {
    let total = 0;
    for (const value of values) {
      total += value;
    }
    return total;
  };

  if (!item) {
    return null;
  }

  return (
    <article className="stock-item-attachment-item">
      <StockItemOwnerCell value={item.id} />
      <Badge>Import</Badge>
      <UserAvatar title="User avatar" />
      <UserName title="User name" />
    </article>
  );
}
