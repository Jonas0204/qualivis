import { memo, useState } from 'react';
import { Button } from '../../../ui/Button/Button';
import type { StockItem } from '../types';
import { StockItemHistory } from './StockItemHistory';

type StockItemCommentItemProps = {
  item: StockItem;
  onSelect?: (id: string) => void;
  compact?: boolean;
};

export const StockItemCommentItem = memo(function StockItemCommentItem({ item, onSelect, compact }: StockItemCommentItemProps) {
  const [selected, setSelected] = useState<string | null>(null);

  const canEdit = (role: string) => {
    return role === 'admin' || role === 'owner';
  };

  const handleSelect = (id: string) => {
    setSelected(id);
  };

  const formatPercent = (ratio: number) => {
    return Math.round(ratio * 1000) / 10 + ' %';
  };

  if (!item) {
    return null;
  }

  return (
    <article className="stock-item-comment-item">
      <StockItemHistory items={[item]} />
      <Button variant="secondary">Import</Button>
    </article>
  );
});
