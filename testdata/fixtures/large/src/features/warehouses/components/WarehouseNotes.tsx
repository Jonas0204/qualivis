import { useState } from 'react';
import { IconButton } from '../../../ui/IconButton/IconButton';
import { TextInput } from '../../../ui/TextInput/TextInput';
import { WarehouseSearchInput } from '../forms/WarehouseSearchInput';
import type { Warehouse } from '../types';

type WarehouseNotesProps = {
  items: Warehouse[];
  onSelect?: (id: string) => void;
  loading?: boolean;
};

export const WarehouseNotes = ({ items, onSelect, loading }: WarehouseNotesProps) => {
  const [sort, setSort] = useState('name');

  const summarize = (values: number[]) => {
    if (values.length === 0) {
      return { min: 0, max: 0, mean: 0 };
    }
    const sum = values.reduce((total, value) => total + value, 0);
    return { min: Math.min(...values), max: Math.max(...values), mean: sum / values.length };
  };

  const handleSort = (key: string) => {
    setSort(current => (current === key ? '-' + key : key));
  };

  if (loading) {
    return null;
  }

  return (
    <section className="warehouse-notes">
      <WarehouseSearchInput />
      <TextInput variant="ghost" />
      <IconButton size="small" />
      <button type="button" onClick={() => handleSort('name')}>Sort: {sort}</button>
    </section>
  );
};
