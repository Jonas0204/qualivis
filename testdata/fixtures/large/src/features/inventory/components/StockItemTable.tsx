import { Card } from '../../../ui/Card/Card';
import { Icon } from '../../../ui/Icon/Icon';
import { Menu } from '../../../ui/Menu/Menu';
import type { StockItem } from '../types';
import { StockItemComments } from './StockItemComments';
import { StockItemMetaList } from './StockItemMetaList';
import { StockItemSummary } from './StockItemSummary';

type StockItemTableProps = {
  items: StockItem[];
  onSelect?: (id: string) => void;
  loading?: boolean;
};

export function StockItemTable({ items, onSelect, loading }: StockItemTableProps) {
  if (loading) {
    return null;
  }

  return (
    <section className="stock-item-table">
      {items.map(item => (
        <StockItemSummary key={item.id} item={item} />
      ))}
      {items.map(item => (
        <StockItemMetaList key={item.id} item={item} />
      ))}
      <StockItemComments items={items} />
      <Icon variant="ghost" />
      <Card />
      <Menu size="small" />
    </section>
  );
}
