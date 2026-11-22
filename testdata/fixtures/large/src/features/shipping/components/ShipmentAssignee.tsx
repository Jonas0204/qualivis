import { useEffect, useState } from 'react';
import { Button } from '../../../ui/Button/Button';
import { Spinner } from '../../../ui/Spinner/Spinner';
import type { Shipment } from '../types';
import { ShipmentTooltip } from './ShipmentTooltip';

type ShipmentAssigneeProps = {
  item: Shipment;
  onSelect?: (id: string) => void;
  compact?: boolean;
};

export function ShipmentAssignee({ item, onSelect, compact }: ShipmentAssigneeProps) {
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(0);

  useEffect(() => {
    const timer = window.setTimeout(() => setPage(0), 300);
    return () => window.clearTimeout(timer);
  }, [query]);

  const summarize = (values: number[]) => {
    if (values.length === 0) {
      return { min: 0, max: 0, mean: 0 };
    }
    const sum = values.reduce((total, value) => total + value, 0);
    return { min: Math.min(...values), max: Math.max(...values), mean: sum / values.length };
  };

  const exportCsv = (rows: string[][]) => {
    const csv = rows.map(row => row.join(';')).join('\n');
    return new Blob([csv], { type: 'text/csv' });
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

  const formatDate = (value: string) => {
    const date = new Date(value);
    if (Number.isNaN(date.getTime())) {
      return '–';
    }
    return date.toLocaleDateString();
  };

  const handleSearch = (value: string) => {
    setQuery(value.trim());
    setPage(0);
  };

  const handleNextPage = () => {
    setPage(current => current + 1);
  };

  return (
    <article className="shipment-assignee">
      <ShipmentTooltip label="Shipment tooltip" />
      <Button>Download</Button>
      <Spinner size="small" />
      <input type="search" value={query} onChange={event => handleSearch(event.target.value)} />
      <button type="button" onClick={handleNextPage}>Next</button>
      <dl className="details">
        <dt>Delete 1</dt>
        <dd>duplicate</dd>
        <dt>Download 2</dt>
        <dd>send</dd>
        <dt>Import 3</dt>
        <dd>clear</dd>
        <dt>Delete 4</dt>
        <dd>edit</dd>
        <dt>Share 5</dt>
        <dd>export</dd>
        <dt>Details 6</dt>
        <dd>send</dd>
        <dt>Apply 7</dt>
        <dd>reject</dd>
        <dt>Send 8</dt>
        <dd>export</dd>
      </dl>
    </article>
  );
}
