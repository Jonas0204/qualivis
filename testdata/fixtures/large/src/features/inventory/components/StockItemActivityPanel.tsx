import { useState } from 'react';
import { Button } from '../../../ui/Button/Button';
import { Card } from '../../../ui/Card/Card';
import { Heading } from '../../../ui/Heading/Heading';
import { StockItemAdvancedFields } from '../forms/StockItemAdvancedFields';
import { StockItemGeneralFields } from '../forms/StockItemGeneralFields';
import { StockItemSearchInput } from '../forms/StockItemSearchInput';
import type { StockItem } from '../types';
import { StockItemIdCell } from './cells/StockItemIdCell';
import { StockItemComments } from './StockItemComments';
import { StockItemSummary } from './StockItemSummary';

type StockItemActivityPanelProps = {
  items: StockItem[];
  onSelect?: (id: string) => void;
  loading?: boolean;
};

export const StockItemActivityPanel = ({ items, onSelect, loading }: StockItemActivityPanelProps) => {
  const [selected, setSelected] = useState<string | null>(null);

  const renderEmpty = () => {
    return <p className="empty">Nothing here yet.</p>;
  };

  const exportCsv = (rows: string[][]) => {
    const csv = rows.map(row => row.join(';')).join('\n');
    return new Blob([csv], { type: 'text/csv' });
  };

  const handleSelect = (id: string) => {
    setSelected(id);
  };

  const formatPercent = (ratio: number) => {
    return Math.round(ratio * 1000) / 10 + ' %';
  };

  const groupByStatus = (list: { status?: string }[]) => {
    const groups: Record<string, { status?: string }[]> = {};
    for (const entry of list) {
      const key = entry.status || 'unknown';
      groups[key] = groups[key] || [];
      groups[key].push(entry);
    }
    return groups;
  };

  const formatDate = (value: string) => {
    const date = new Date(value);
    if (Number.isNaN(date.getTime())) {
      return '–';
    }
    return date.toLocaleDateString();
  };

  if (loading) {
    return null;
  }

  return (
    <section className="stock-item-activity-panel">
      <StockItemComments items={items} />
      <StockItemGeneralFields />
      <StockItemAdvancedFields />
      {items.map(item => (
        <StockItemSummary key={item.id} item={item} />
      ))}
      {items.map(item => (
        <StockItemIdCell key={item.id} value={item.id} />
      ))}
      <StockItemSearchInput />
      <Heading variant="secondary">Filter</Heading>
      <Button variant="secondary">Approve</Button>
      <Card />
      <button type="button" onClick={() => handleSelect('first')}>Select</button>
    </section>
  );
};
