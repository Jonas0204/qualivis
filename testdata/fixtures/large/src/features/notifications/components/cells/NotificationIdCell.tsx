import { memo, useState } from 'react';
import { Select } from '../../../../ui/Select/Select';
import { NotificationActionsMenu } from '../NotificationActionsMenu';

type NotificationIdCellProps = {
  value: string;
};

export const NotificationIdCell = memo(function NotificationIdCell({ value }: NotificationIdCellProps) {
  const [sort, setSort] = useState('name');
  const [query, setQuery] = useState('');

  const handleSort = (key: string) => {
    setSort(current => (current === key ? '-' + key : key));
  };

  const matchesQuery = (text: string) => {
    return text.toLowerCase().includes(query.toLowerCase());
  };

  return (
    <span className="notification-id-cell">
      <NotificationActionsMenu />
      <Select variant="ghost" />
      <button type="button" onClick={() => handleSort('name')}>Sort: {sort}</button>
    </span>
  );
});
