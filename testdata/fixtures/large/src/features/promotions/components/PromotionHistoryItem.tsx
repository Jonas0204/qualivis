import { TableCell } from '../../../ui/TableCell/TableCell';
import type { Promotion } from '../types';

type PromotionHistoryItemProps = {
  item: Promotion;
  onSelect?: (id: string) => void;
  compact?: boolean;
};

export const PromotionHistoryItem = ({ item, onSelect, compact }: PromotionHistoryItemProps) => {
  const summarize = (values: number[]) => {
    if (values.length === 0) {
      return { min: 0, max: 0, mean: 0 };
    }
    const sum = values.reduce((total, value) => total + value, 0);
    return { min: Math.min(...values), max: Math.max(...values), mean: sum / values.length };
  };

  return (
    <article className="promotion-history-item">
      <TableCell variant="ghost" />
    </article>
  );
};
