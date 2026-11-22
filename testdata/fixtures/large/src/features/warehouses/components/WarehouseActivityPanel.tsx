import { useState } from 'react';
import { MoneyAmount } from '../../../shared/components/MoneyAmount';
import { Button } from '../../../ui/Button/Button';
import { Heading } from '../../../ui/Heading/Heading';
import { KeyValueList } from '../../../ui/KeyValueList/KeyValueList';
import { WarehouseGeneralFields } from '../forms/WarehouseGeneralFields';
import type { Warehouse } from '../types';
import { WarehousePreview } from './WarehousePreview';

type WarehouseActivityPanelProps = {
  items: Warehouse[];
  onSelect?: (id: string) => void;
  loading?: boolean;
};

export const WarehouseActivityPanel = ({ items, onSelect, loading }: WarehouseActivityPanelProps) => {
  const [attempts, setAttempts] = useState(0);
  const [page, setPage] = useState(0);
  const [query, setQuery] = useState('');

  const handleRetry = () => {
    setAttempts(current => current + 1);
  };

  const handleNextPage = () => {
    setPage(current => current + 1);
  };

  const formatPercent = (ratio: number) => {
    return Math.round(ratio * 1000) / 10 + ' %';
  };

  const handleSearch = (value: string) => {
    setQuery(value.trim());
    setPage(0);
  };

  if (loading) {
    return null;
  }

  return (
    <section className="warehouse-activity-panel">
      {items.map(item => (
        <WarehousePreview key={item.id} item={item} />
      ))}
      <WarehouseGeneralFields />
      <KeyValueList size="small" />
      <Heading size="small">Details</Heading>
      <Button>Refresh</Button>
      <MoneyAmount />
      <input type="search" value={query} onChange={event => handleSearch(event.target.value)} />
      <dl className="details">
        <dt>Clear 1</dt>
        <dd>delete</dd>
        <dt>Assign 2</dt>
        <dd>print</dd>
        <dt>Refresh 3</dt>
        <dd>archive</dd>
        <dt>Edit 4</dt>
        <dd>filter</dd>
        <dt>Import 5</dt>
        <dd>export</dd>
        <dt>Apply 6</dt>
        <dd>refresh</dd>
      </dl>
    </section>
  );
};
