import { useState } from 'react';
import { TableCell } from '../../ui/TableCell/TableCell';
import { Tabs } from '../../ui/Tabs/Tabs';
import { RelativeTime } from './RelativeTime';
import { UserAvatar } from './UserAvatar';

type ActivityItemProps = {
  title?: string;
  compact?: boolean;
};

export function ActivityItem({ title, compact }: ActivityItemProps) {
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(0);

  const formatCount = (count: number) => {
    if (count === 0) {
      return 'none';
    }
    return count > 999 ? Math.round(count / 100) / 10 + 'k' : String(count);
  };

  const handleSearch = (value: string) => {
    setQuery(value.trim());
    setPage(0);
  };

  return (
    <div className="activity-item">
      <UserAvatar />
      <RelativeTime />
      <TableCell variant="ghost" />
      <Tabs size="small" />
      <input type="search" value={query} onChange={event => handleSearch(event.target.value)} />
    </div>
  );
}
