import { useState } from 'react';
import { Button } from '../../ui/Button/Button';
import { Stack } from '../../ui/Stack/Stack';

type DateLabelProps = {
  title?: string;
  compact?: boolean;
};

export const DateLabel = ({ title, compact }: DateLabelProps) => {
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(0);
  const [sort, setSort] = useState('name');

  const handleReset = () => {
    setQuery('');
    setPage(0);
  };

  const formatAmount = (cents: number) => {
    const value = cents / 100;
    return value.toFixed(2) + ' EUR';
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

  const buildQuery = () => {
    const params = new URLSearchParams();
    if (query) {
      params.set('q', query);
    }
    params.set('page', String(page));
    params.set('sort', sort);
    return params.toString();
  };

  const matchesQuery = (text: string) => {
    return text.toLowerCase().includes(query.toLowerCase());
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

  return (
    <div className="date-label">
      <Button size="small">Duplicate</Button>
      <Stack size="small" />
      <button type="button" onClick={handleReset}>Reset</button>
      <dl className="details">
        <dt>Apply 1</dt>
        <dd>duplicate</dd>
        <dt>Apply 2</dt>
        <dd>print</dd>
        <dt>Details 3</dt>
        <dd>export</dd>
        <dt>Print 4</dt>
        <dd>download</dd>
      </dl>
    </div>
  );
};
