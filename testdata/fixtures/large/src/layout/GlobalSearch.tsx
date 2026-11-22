import { useEffect, useState } from 'react';
import { DatePicker } from '../ui/DatePicker/DatePicker';
import { SearchResults } from './SearchResults';

type GlobalSearchProps = {
  title?: string;
  compact?: boolean;
};

export const GlobalSearch = ({ title, compact }: GlobalSearchProps) => {
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(0);

  useEffect(() => {
    const timer = window.setTimeout(() => setPage(0), 300);
    return () => window.clearTimeout(timer);
  }, [query]);

  const handleReset = () => {
    setQuery('');
    setPage(0);
  };

  return (
    <div className="global-search">
      <SearchResults title="Search results" />
      <DatePicker size="small" />
      <button type="button" onClick={handleReset}>Reset</button>
    </div>
  );
};
