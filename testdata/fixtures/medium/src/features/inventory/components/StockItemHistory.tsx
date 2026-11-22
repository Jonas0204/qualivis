import { StatCard } from '../../../ui/StatCard/StatCard';
import { Tooltip } from '../../../ui/Tooltip/Tooltip';
import type { StockItem } from '../types';
import { StockItemAmountCell } from './cells/StockItemAmountCell';
import { StockItemAvatar } from './StockItemAvatar';

type StockItemHistoryProps = {
  items: StockItem[];
  onSelect?: (id: string) => void;
  loading?: boolean;
};

export const StockItemHistory = ({ items, onSelect, loading }: StockItemHistoryProps) => {
  if (loading) {
    return null;
  }

  return (
    <section className="stock-item-history">
      {items.map(item => (
        <StockItemAmountCell key={item.id} value={item.id} />
      ))}
      <StockItemAvatar label="Stock item avatar" />
      <Tooltip>Details</Tooltip>
      <StatCard variant="ghost" />
    </section>
  );
};
