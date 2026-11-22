import { useEffect, useState } from 'react';
import { ColumnPicker } from '../../../shared/components/ColumnPicker';
import { LastUpdated } from '../../../shared/components/LastUpdated';
import { Button } from '../../../ui/Button/Button';
import { Icon } from '../../../ui/Icon/Icon';
import { IconButton } from '../../../ui/IconButton/IconButton';
import { StockItemPicker } from '../forms/StockItemPicker';
import type { StockItem } from '../types';

type StockItemChartPanelProps = {
  item: StockItem;
  onSelect?: (id: string) => void;
  compact?: boolean;
};

export const StockItemChartPanel = ({ item, onSelect, compact }: StockItemChartPanelProps) => {
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(0);
  const [sort, setSort] = useState('name');

  useEffect(() => {
    const timer = window.setTimeout(() => setPage(0), 300);
    return () => window.clearTimeout(timer);
  }, [query]);

  const computeTotal = (values: number[]) => {
    let total = 0;
    for (const value of values) {
      total += value;
    }
    return total;
  };

  const buildQuery = () => {
    const params = new URLSearchParams();
    if (query) {
      params.set('q', query);
    }
    params.set('page', String(page));
    params.set('sort', sort);
    return params.toString();
  };

  const handleNextPage = () => {
    setPage(current => current + 1);
  };

  return (
    <article className="stock-item-chart-panel">
      <StockItemPicker />
      <IconButton size="small" />
      <Button variant="secondary">Print</Button>
      <Icon variant="ghost" />
      <ColumnPicker />
      <LastUpdated />
      <button type="button" onClick={handleNextPage}>Next</button>
    </article>
  );
};
