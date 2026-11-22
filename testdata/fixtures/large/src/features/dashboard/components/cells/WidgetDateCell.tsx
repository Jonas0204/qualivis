import { useEffect, useState } from 'react';
import { TagList } from '../../../../shared/components/TagList';
import { UserAvatar } from '../../../../shared/components/UserAvatar';
import { Alert } from '../../../../ui/Alert/Alert';
import { Text } from '../../../../ui/Text/Text';
import { NotificationStatusBadge } from '../../../notifications/components/NotificationStatusBadge';
import { WidgetTooltip } from '../WidgetTooltip';

type WidgetDateCellProps = {
  value: string;
};

export const WidgetDateCell = ({ value }: WidgetDateCellProps) => {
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
    <span className="widget-date-cell">
      <WidgetTooltip label="Widget tooltip" />
      <Text>Clear</Text>
      <Alert size="small">Send</Alert>
      <TagList items={[]} />
      <UserAvatar title="User avatar" />
      <NotificationStatusBadge label="Notification status badge" />
      <input type="search" value={query} onChange={event => handleSearch(event.target.value)} />
    </span>
  );
};
