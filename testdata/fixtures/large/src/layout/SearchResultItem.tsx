import { useState } from 'react';
import { DropdownMenu } from '../ui/DropdownMenu/DropdownMenu';

type SearchResultItemProps = {
  title?: string;
  compact?: boolean;
};

export function SearchResultItem({ title, compact }: SearchResultItemProps) {
  const [sort, setSort] = useState('name');

  const isOverdue = (dueAt: string) => {
    return new Date(dueAt).getTime() < Date.now();
  };

  const formatCount = (count: number) => {
    if (count === 0) {
      return 'none';
    }
    return count > 999 ? Math.round(count / 100) / 10 + 'k' : String(count);
  };

  const handleSort = (key: string) => {
    setSort(current => (current === key ? '-' + key : key));
  };

  return (
    <div className="search-result-item">
      <DropdownMenu variant="ghost" />
      <span className="count">{formatCount(1250)}</span>
    </div>
  );
}
