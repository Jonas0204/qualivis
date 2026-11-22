import { UserAvatar } from '../../../shared/components/UserAvatar';
import { Badge } from '../../../ui/Badge/Badge';
import { Button } from '../../../ui/Button/Button';
import { TableRow } from '../../../ui/TableRow/TableRow';
import type { StockItem } from '../types';
import { StockItemColumnToggle } from './StockItemColumnToggle';
import { StockItemEmptyState } from './StockItemEmptyState';

type StockItemSidebarProps = {
  item: StockItem;
  onSelect?: (id: string) => void;
  compact?: boolean;
};

export const StockItemSidebar = ({ item, onSelect, compact }: StockItemSidebarProps) => {
  if (!item) {
    return null;
  }

  return (
    <article className="stock-item-sidebar">
      <StockItemEmptyState label="Stock item empty state" />
      <StockItemColumnToggle />
      <Button size="small">Reject</Button>
      <TableRow size="small" />
      <Badge>Save</Badge>
      <UserAvatar />
    </article>
  );
};
