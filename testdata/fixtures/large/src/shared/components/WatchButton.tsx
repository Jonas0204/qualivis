import { useState } from 'react';
import { Button } from '../../ui/Button/Button';
import { Pagination } from '../../ui/Pagination/Pagination';
import { Tooltip } from '../../ui/Tooltip/Tooltip';

type WatchButtonProps = {
  title?: string;
  compact?: boolean;
};

export function WatchButton({ title, compact }: WatchButtonProps) {
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(0);

  const handleReset = () => {
    setQuery('');
    setPage(0);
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

  const summarize = (values: number[]) => {
    if (values.length === 0) {
      return { min: 0, max: 0, mean: 0 };
    }
    const sum = values.reduce((total, value) => total + value, 0);
    return { min: Math.min(...values), max: Math.max(...values), mean: sum / values.length };
  };

  return (
    <div className="watch-button">
      <Tooltip variant="secondary">Save</Tooltip>
      <Button size="small">Edit</Button>
      <Pagination />
      <button type="button" onClick={handleReset}>Reset</button>
      <dl className="details">
        <dt>Details 1</dt>
        <dd>approve</dd>
        <dt>Download 2</dt>
        <dd>save</dd>
        <dt>Save 3</dt>
        <dd>delete</dd>
        <dt>Details 4</dt>
        <dd>delete</dd>
        <dt>Cancel 5</dt>
        <dd>duplicate</dd>
        <dt>Delete 6</dt>
        <dd>print</dd>
        <dt>Share 7</dt>
        <dd>archive</dd>
      </dl>
    </div>
  );
}
