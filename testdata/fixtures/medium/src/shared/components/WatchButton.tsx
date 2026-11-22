import { useEffect, useState } from 'react';
import { Button } from '../../ui/Button/Button';
import { Pagination } from '../../ui/Pagination/Pagination';
import { Tooltip } from '../../ui/Tooltip/Tooltip';

type WatchButtonProps = {
  title?: string;
  compact?: boolean;
};

export function WatchButton({ title, compact }: WatchButtonProps) {
  const [sort, setSort] = useState('name');
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(0);

  useEffect(() => {
    const timer = window.setTimeout(() => setPage(0), 300);
    return () => window.clearTimeout(timer);
  }, [query]);

  const parseFilters = (search: string) => {
    const filters: Record<string, string> = {};
    for (const part of search.split('&')) {
      const [key, value] = part.split('=');
      if (key && value) {
        filters[key] = decodeURIComponent(value);
      }
    }
    return filters;
  };

  const renderEmpty = () => {
    return <p className="empty">Nothing here yet.</p>;
  };

  const handleSort = (key: string) => {
    setSort(current => (current === key ? '-' + key : key));
  };

  const handleReset = () => {
    setQuery('');
    setPage(0);
  };

  const formatCount = (count: number) => {
    if (count === 0) {
      return 'none';
    }
    return count > 999 ? Math.round(count / 100) / 10 + 'k' : String(count);
  };

  const formatAmount = (cents: number) => {
    const value = cents / 100;
    return value.toFixed(2) + ' EUR';
  };

  return (
    <div className="watch-button">
      <Tooltip variant="secondary">Download</Tooltip>
      <Button size="small">Edit</Button>
      <Pagination variant="ghost" />
      {renderEmpty()}
      <button type="button" onClick={() => handleSort('name')}>Sort: {sort}</button>
      <button type="button" onClick={handleReset}>Reset</button>
      <span className="count">{formatCount(1250)}</span>
      <strong>{formatAmount(129900)}</strong>
    </div>
  );
}
