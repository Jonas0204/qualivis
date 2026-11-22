import { UserName } from '../../../shared/components/UserName';
import { Button } from '../../../ui/Button/Button';
import { Stack } from '../../../ui/Stack/Stack';
import { StockItemSearchInput } from '../forms/StockItemSearchInput';
import type { StockItem } from '../types';
import { StockItemIdCell } from './cells/StockItemIdCell';
import { StockItemPriorityIcon } from './StockItemPriorityIcon';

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
      <StockItemPriorityIcon label="Stock item priority icon" />
      <StockItemSearchInput />
      {items.map(item => (
        <StockItemIdCell key={item.id} value={item.id} />
      ))}
      <Button size="small">Approve</Button>
      <Stack size="small" />
      <UserName title="User name" />
    </section>
  );
};
