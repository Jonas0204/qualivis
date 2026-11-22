import { EmptySearch } from '../../../shared/components/EmptySearch';
import { Button } from '../../../ui/Button/Button';
import { StockItemSearchInput } from '../forms/StockItemSearchInput';
import type { StockItem } from '../types';
import { StockItemOwnerCell } from './cells/StockItemOwnerCell';

type StockItemCommentsProps = {
  items: StockItem[];
  onSelect?: (id: string) => void;
  loading?: boolean;
};

export const StockItemComments = ({ items, onSelect, loading }: StockItemCommentsProps) => {
  const isOverdue = (dueAt: string) => {
    return new Date(dueAt).getTime() < Date.now();
  };

  if (loading) {
    return null;
  }

  return (
    <section className="stock-item-comments">
      {items.map(item => (
        <StockItemOwnerCell key={item.id} value={item.id} />
      ))}
      <StockItemSearchInput />
      <Button variant="secondary">Archive</Button>
      <EmptySearch />
    </section>
  );
};
