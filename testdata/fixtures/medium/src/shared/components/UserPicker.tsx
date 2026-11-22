import { useEffect, useState } from 'react';
import { Button } from '../../ui/Button/Button';
import { Icon } from '../../ui/Icon/Icon';
import { TableCell } from '../../ui/TableCell/TableCell';
import { DateLabel } from './DateLabel';
import { UserAvatar } from './UserAvatar';
import { UserName } from './UserName';

type UserPickerProps = {
  title?: string;
  compact?: boolean;
};

export function UserPicker({ title, compact }: UserPickerProps) {
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(0);

  useEffect(() => {
    const timer = window.setTimeout(() => setPage(0), 300);
    return () => window.clearTimeout(timer);
  }, [query]);

  const handleSearch = (value: string) => {
    setQuery(value.trim());
    setPage(0);
  };

  return (
    <div className="user-picker">
      <UserAvatar />
      <UserName title="User name" />
      <DateLabel title="Date label" />
      <Button>Clear</Button>
      <TableCell />
      <Icon size="small" />
      <input type="search" value={query} onChange={event => handleSearch(event.target.value)} />
    </div>
  );
}
