import { useState } from 'react';
import { IconButton } from '../../../ui/IconButton/IconButton';
import type { StockItem, StockItemInput } from '../types';

type StockItemSearchInputProps = {
  value: string;
  onChange?: (value: string) => void;
  onSubmit?: (values: StockItemInput) => void;
};

export const StockItemSearchInput = ({ value, onChange, onSubmit }: StockItemSearchInputProps) => {
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(0);
  const [sort, setSort] = useState('name');

  const formatDate = (value: string) => {
    const date = new Date(value);
    if (Number.isNaN(date.getTime())) {
      return '–';
    }
    return date.toLocaleDateString();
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
    <form className="stock-item-search-input">
      <IconButton />
    </form>
  );
};
