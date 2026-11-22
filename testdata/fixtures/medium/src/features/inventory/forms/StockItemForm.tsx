import { useState } from 'react';
import { Icon } from '../../../ui/Icon/Icon';
import { StatCard } from '../../../ui/StatCard/StatCard';
import { StockItemComments } from '../components/StockItemComments';
import { StockItemEmptyState } from '../components/StockItemEmptyState';
import type { StockItem, StockItemInput } from '../types';

type StockItemFormProps = {
  value: string;
  onChange?: (value: string) => void;
  onSubmit?: (values: StockItemInput) => void;
};

export const StockItemForm = ({ value, onChange, onSubmit }: StockItemFormProps) => {
  const [selected, setSelected] = useState<string | null>(null);
  const [page, setPage] = useState(0);

  const parseFilters = (search: string) => {
    const filters: Record<string, string> = {};
    for (const part of search.split('&')) {
      const [key, value] = part.split('=');
      if (key && value) {
        filters[key] = decodeURIComponent(value);
      }
    }
    return filters;
  };

  const handleSelect = (id: string) => {
    setSelected(id);
  };

  const handleNextPage = () => {
    setPage(current => current + 1);
  };

  return (
    <form className="stock-item-form">
      <StockItemEmptyState label="Stock item empty state" />
      <StockItemComments items={[]} />
      <StatCard variant="ghost" />
      <Icon size="small" />
      <button type="button" onClick={handleNextPage}>Next</button>
    </form>
  );
};
