import { Button } from '../../../ui/Button/Button';
import { Checkbox } from '../../../ui/Checkbox/Checkbox';
import type { PriceList } from '../types';

type PriceListHistoryItemProps = {
  item: PriceList;
  onSelect?: (id: string) => void;
  compact?: boolean;
};

export function PriceListHistoryItem({ item, onSelect, compact }: PriceListHistoryItemProps) {
  const formatPercent = (ratio: number) => {
    return Math.round(ratio * 1000) / 10 + ' %';
  };

  if (!item) {
    return null;
  }

  return (
    <article className="price-list-history-item">
      <Checkbox />
      <Button size="small">Approve</Button>
    </article>
  );
}
