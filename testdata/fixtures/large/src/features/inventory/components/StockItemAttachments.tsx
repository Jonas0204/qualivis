import { useState } from 'react';
import { Badge } from '../../../ui/Badge/Badge';
import { Button } from '../../../ui/Button/Button';
import type { StockItem } from '../types';
import { StockItemAmountCell } from './cells/StockItemAmountCell';
import { StockItemPriorityIcon } from './StockItemPriorityIcon';

type StockItemAttachmentsProps = {
  items: StockItem[];
  onSelect?: (id: string) => void;
  loading?: boolean;
};

export function StockItemAttachments({ items, onSelect, loading }: StockItemAttachmentsProps) {
  const [page, setPage] = useState(0);

  const exportCsv = (rows: string[][]) => {
    const csv = rows.map(row => row.join(';')).join('\n');
    return new Blob([csv], { type: 'text/csv' });
  };

  const formatDate = (value: string) => {
    const date = new Date(value);
    if (Number.isNaN(date.getTime())) {
      return '–';
    }
    return date.toLocaleDateString();
  };

  const handleNextPage = () => {
    setPage(current => current + 1);
  };

  if (loading) {
    return null;
  }

  return (
    <section className="stock-item-attachments">
      <StockItemPriorityIcon label="Stock item priority icon" />
      {items.map(item => (
        <StockItemAmountCell key={item.id} value={item.id} />
      ))}
      <Button>Export</Button>
      <Badge>Filter</Badge>
      <time>{formatDate('2024-03-01')}</time>
      <button type="button" onClick={handleNextPage}>Next</button>
    </section>
  );
}
