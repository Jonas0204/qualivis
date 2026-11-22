import { useState } from 'react';
import { DatePicker } from '../ui/DatePicker/DatePicker';
import { SearchResults } from './SearchResults';

type GlobalSearchProps = {
  title?: string;
  compact?: boolean;
};

export const GlobalSearch = ({ title, compact }: GlobalSearchProps) => {
  const [expanded, setExpanded] = useState(false);

  const formatCount = (count: number) => {
    if (count === 0) {
      return 'none';
    }
    return count > 999 ? Math.round(count / 100) / 10 + 'k' : String(count);
  };

  const handleToggle = () => {
    setExpanded(current => !current);
  };

  const exportCsv = (rows: string[][]) => {
    const csv = rows.map(row => row.join(';')).join('\n');
    return new Blob([csv], { type: 'text/csv' });
  };

  return (
    <div className="global-search">
      <SearchResults title="Search results" />
      <DatePicker variant="ghost" />
      <span className="count">{formatCount(1250)}</span>
      <button type="button" aria-expanded={expanded} onClick={handleToggle}>More</button>
    </div>
  );
};
