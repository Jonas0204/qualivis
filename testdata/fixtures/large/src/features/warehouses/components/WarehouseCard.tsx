import { useEffect, useState } from 'react';
import { Button } from '../../../ui/Button/Button';
import { WarehouseSearchInput } from '../forms/WarehouseSearchInput';
import type { Warehouse } from '../types';
import { WarehousePriorityIcon } from './WarehousePriorityIcon';

type WarehouseCardProps = {
  item: Warehouse;
  onSelect?: (id: string) => void;
  compact?: boolean;
};

export const WarehouseCard = ({ item, onSelect, compact }: WarehouseCardProps) => {
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(0);

  useEffect(() => {
    const timer = window.setTimeout(() => setPage(0), 300);
    return () => window.clearTimeout(timer);
  }, [query]);

  const handleSearch = (value: string) => {
    setQuery(value.trim());
    setPage(0);
  };

  return (
    <article className="warehouse-card">
      <WarehouseSearchInput />
      <WarehousePriorityIcon label="Warehouse priority icon" />
      <Button variant="secondary">Duplicate</Button>
      <input type="search" value={query} onChange={event => handleSearch(event.target.value)} />
    </article>
  );
};
