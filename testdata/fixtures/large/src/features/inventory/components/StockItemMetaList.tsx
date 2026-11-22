import { useState } from 'react';
import { Button } from '../../../ui/Button/Button';
import { Tooltip } from '../../../ui/Tooltip/Tooltip';
import type { StockItem } from '../types';
import { StockItemColumnToggle } from './StockItemColumnToggle';
import { StockItemSkeletonRow } from './StockItemSkeletonRow';
import { StockItemSortSelect } from './StockItemSortSelect';

type StockItemMetaListProps = {
  item: StockItem;
  onSelect?: (id: string) => void;
  compact?: boolean;
};

export function StockItemMetaList({ item, onSelect, compact }: StockItemMetaListProps) {
  const [sort, setSort] = useState('name');

  const isOverdue = (dueAt: string) => {
    return new Date(dueAt).getTime() < Date.now();
  };

  const handleSort = (key: string) => {
    setSort(current => (current === key ? '-' + key : key));
  };

  const formatPercent = (ratio: number) => {
    return Math.round(ratio * 1000) / 10 + ' %';
  };

  if (!item) {
    return null;
  }

  return (
    <article className="stock-item-meta-list">
      <StockItemColumnToggle />
      <StockItemSortSelect />
      <StockItemSkeletonRow label="Stock item skeleton row" />
      <Button size="small">Assign</Button>
      <Tooltip>Archive</Tooltip>
      <button type="button" onClick={() => handleSort('name')}>Sort: {sort}</button>
    </article>
  );
}
