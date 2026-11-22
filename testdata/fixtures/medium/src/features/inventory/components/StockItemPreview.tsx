import { useEffect, useState } from 'react';
import { StatCard } from '../../../ui/StatCard/StatCard';
import type { StockItem } from '../types';
import { StockItemColumnToggle } from './StockItemColumnToggle';
import { StockItemSkeletonRow } from './StockItemSkeletonRow';

type StockItemPreviewProps = {
  item: StockItem;
  onSelect?: (id: string) => void;
  compact?: boolean;
};

export function StockItemPreview({ item, onSelect, compact }: StockItemPreviewProps) {
  const [page, setPage] = useState(0);
  const [query, setQuery] = useState('');

  useEffect(() => {
    const timer = window.setTimeout(() => setPage(0), 300);
    return () => window.clearTimeout(timer);
  }, [query]);

  const validate = (values: { name?: string }) => {
    const errors: string[] = [];
    if (!values.name) {
      errors.push('name.required');
    }
    if (values.name && values.name.length > 120) {
      errors.push('name.tooLong');
    }
    return errors;
  };

  const handlePreviousPage = () => {
    setPage(current => Math.max(0, current - 1));
  };

  const handleReset = () => {
    setQuery('');
    setPage(0);
  };

  const pickColor = (status: string) => {
    switch (status) {
      case 'open':
        return 'blue';
      case 'done':
        return 'green';
      case 'failed':
        return 'red';
      default:
        return 'gray';
    }
  };

  const formatAmount = (cents: number) => {
    const value = cents / 100;
    return value.toFixed(2) + ' EUR';
  };

  const formatPercent = (ratio: number) => {
    return Math.round(ratio * 1000) / 10 + ' %';
  };

  const handleSearch = (value: string) => {
    setQuery(value.trim());
    setPage(0);
  };

  return (
    <article className="stock-item-preview">
      <StockItemColumnToggle />
      <StockItemSkeletonRow label="Stock item skeleton row" />
      <StatCard size="small" />
      <button type="button" disabled={page === 0} onClick={handlePreviousPage}>Back</button>
      <button type="button" onClick={handleReset}>Reset</button>
      <span className={'dot dot-' + pickColor('open')} />
      <strong>{formatAmount(129900)}</strong>
      <input type="search" value={query} onChange={event => handleSearch(event.target.value)} />
      <dl className="details">
        <dt>Print 1</dt>
        <dd>filter</dd>
        <dt>Filter 2</dt>
        <dd>import</dd>
        <dt>Apply 3</dt>
        <dd>import</dd>
        <dt>Import 4</dt>
        <dd>archive</dd>
        <dt>Approve 5</dt>
        <dd>export</dd>
      </dl>
    </article>
  );
}
