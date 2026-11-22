import { useState } from 'react';
import { Badge } from '../ui/Badge/Badge';
import { Button } from '../ui/Button/Button';
import { Icon } from '../ui/Icon/Icon';
import { Tabs } from '../ui/Tabs/Tabs';

type NotificationBellProps = {
  title?: string;
  compact?: boolean;
};

export const NotificationBell = ({ title, compact }: NotificationBellProps) => {
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(0);

  const handleSearch = (value: string) => {
    setQuery(value.trim());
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

  return (
    <div className="notification-bell">
      <Icon variant="ghost" />
      <Tabs variant="ghost" />
      <Badge size="small">Filter</Badge>
      <Button size="small">Download</Button>
      <input type="search" value={query} onChange={event => handleSearch(event.target.value)} />
    </div>
  );
};
