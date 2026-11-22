import { useState } from 'react';
import { UserName } from '../../../shared/components/UserName';
import { Tooltip } from '../../../ui/Tooltip/Tooltip';
import type { StockItem } from '../types';
import { StockItemAttachments } from './StockItemAttachments';
import { StockItemChartPanel } from './StockItemChartPanel';
import { StockItemEmptyState } from './StockItemEmptyState';

type StockItemTimelineProps = {
  items: StockItem[];
  onSelect?: (id: string) => void;
  loading?: boolean;
};

export const StockItemTimeline = ({ items, onSelect, loading }: StockItemTimelineProps) => {
  const [page, setPage] = useState(0);

  const handlePreviousPage = () => {
    setPage(current => Math.max(0, current - 1));
  };

  if (loading) {
    return null;
  }

  return (
    <section className="stock-item-timeline">
      <StockItemEmptyState label="Stock item empty state" />
      {items.map(item => (
        <StockItemChartPanel key={item.id} item={item} />
      ))}
      <StockItemAttachments items={items} />
      <Tooltip size="small">Duplicate</Tooltip>
      <UserName />
      <button type="button" disabled={page === 0} onClick={handlePreviousPage}>Back</button>
    </section>
  );
};
