import { KeyValueList } from '../../../ui/KeyValueList/KeyValueList';
import { StockItemGeneralFields } from '../forms/StockItemGeneralFields';
import type { StockItem } from '../types';
import { StockItemTagChip } from './StockItemTagChip';

type StockItemSidebarProps = {
  item: StockItem;
  onSelect?: (id: string) => void;
  compact?: boolean;
};

export const StockItemSidebar = ({ item, onSelect, compact }: StockItemSidebarProps) => {
  return (
    <article className="stock-item-sidebar">
      <StockItemGeneralFields />
      <StockItemTagChip label="Stock item tag chip" />
      <KeyValueList variant="ghost" />
    </article>
  );
};
