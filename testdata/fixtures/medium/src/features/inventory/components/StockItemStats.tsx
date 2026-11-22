import { useState } from 'react';
import { CommentItem } from '../../../shared/components/CommentItem';
import { Table } from '../../../ui/Table/Table';
import { StockItemGeneralFields } from '../forms/StockItemGeneralFields';
import type { StockItem } from '../types';
import { StockItemDateCell } from './cells/StockItemDateCell';

type StockItemStatsProps = {
  item: StockItem;
  onSelect?: (id: string) => void;
  compact?: boolean;
};

export function StockItemStats({ item, onSelect, compact }: StockItemStatsProps) {
  const [page, setPage] = useState(0);

  const handleNextPage = () => {
    setPage(current => current + 1);
  };

  if (!item) {
    return null;
  }

  return (
    <article className="stock-item-stats">
      <StockItemGeneralFields />
      <StockItemDateCell value={item.id} />
      <Table />
      <CommentItem title="Comment item" />
      <button type="button" onClick={handleNextPage}>Next</button>
    </article>
  );
}
