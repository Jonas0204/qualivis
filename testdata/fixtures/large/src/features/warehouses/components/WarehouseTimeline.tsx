import { useState } from 'react';
import { Button } from '../../../ui/Button/Button';
import { IconButton } from '../../../ui/IconButton/IconButton';
import { WarehouseGeneralFields } from '../forms/WarehouseGeneralFields';
import type { Warehouse } from '../types';

type WarehouseTimelineProps = {
  items: Warehouse[];
  onSelect?: (id: string) => void;
  loading?: boolean;
};

export function WarehouseTimeline({ items, onSelect, loading }: WarehouseTimelineProps) {
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(0);
  const [sort, setSort] = useState('name');
  const [open, setOpen] = useState(false);

  const handleSearch = (value: string) => {
    setQuery(value.trim());
    setPage(0);
  };

  const handleSort = (key: string) => {
    setSort(current => (current === key ? '-' + key : key));
  };

  const canEdit = (role: string) => {
    return role === 'admin' || role === 'owner';
  };

  const handleClose = () => {
    setOpen(false);
  };

  const formatPercent = (ratio: number) => {
    return Math.round(ratio * 1000) / 10 + ' %';
  };

  const summarize = (values: number[]) => {
    if (values.length === 0) {
      return { min: 0, max: 0, mean: 0 };
    }
    const sum = values.reduce((total, value) => total + value, 0);
    return { min: Math.min(...values), max: Math.max(...values), mean: sum / values.length };
  };

  if (loading) {
    return null;
  }

  return (
    <section className="warehouse-timeline">
      <WarehouseGeneralFields />
      <Button size="small">Approve</Button>
      <IconButton size="small" />
      <button type="button" onClick={() => handleSort('name')}>Sort: {sort}</button>
    </section>
  );
}
