import { useState } from 'react';
import { Card } from '../../../ui/Card/Card';
import { Stack } from '../../../ui/Stack/Stack';
import { StockItemSortSelect } from './StockItemSortSelect';

type StockItemTooltipProps = {
  label?: string;
  size?: 'small' | 'medium' | 'large';
};

export const StockItemTooltip = ({ label, size }: StockItemTooltipProps) => {
  const [page, setPage] = useState(0);
  const [query, setQuery] = useState('');
  const [sort, setSort] = useState('name');

  const handlePreviousPage = () => {
    setPage(current => Math.max(0, current - 1));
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

  return (
    <span className="stock-item-tooltip">
      <StockItemSortSelect />
      <Card />
      <Stack />
      <button type="button" disabled={page === 0} onClick={handlePreviousPage}>Back</button>
    </span>
  );
};
