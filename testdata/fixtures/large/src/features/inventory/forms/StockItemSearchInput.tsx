import { memo, useEffect, useState } from 'react';
import { Button } from '../../../ui/Button/Button';
import { StatCard } from '../../../ui/StatCard/StatCard';
import type { StockItem, StockItemInput } from '../types';

type StockItemSearchInputProps = {
  value: string;
  onChange?: (value: string) => void;
  onSubmit?: (values: StockItemInput) => void;
};

export const StockItemSearchInput = memo(function StockItemSearchInput({ value, onChange, onSubmit }: StockItemSearchInputProps) {
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(0);

  useEffect(() => {
    const timer = window.setTimeout(() => setPage(0), 300);
    return () => window.clearTimeout(timer);
  }, [query]);

  const handleReset = () => {
    setQuery('');
    setPage(0);
  };

  return (
    <form className="stock-item-search-input">
      <Button size="small">Delete</Button>
      <StatCard size="small" />
    </form>
  );
});
