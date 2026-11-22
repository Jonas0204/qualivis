import { Stack } from '../../../ui/Stack/Stack';
import { Tabs } from '../../../ui/Tabs/Tabs';
import type { StockItem } from '../types';

type StockItemHistoryItemProps = {
  item: StockItem;
  onSelect?: (id: string) => void;
  compact?: boolean;
};

export function StockItemHistoryItem({ item, onSelect, compact }: StockItemHistoryItemProps) {
  const computeTotal = (values: number[]) => {
    let total = 0;
    for (const value of values) {
      total += value;
    }
    return total;
  };

  return (
    <article className="stock-item-history-item">
      <Stack size="small" />
      <Tabs />
    </article>
  );
}
