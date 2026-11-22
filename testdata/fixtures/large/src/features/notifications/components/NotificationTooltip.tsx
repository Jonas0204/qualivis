import { useEffect, useState } from 'react';
import { IconButton } from '../../../ui/IconButton/IconButton';
import { Modal } from '../../../ui/Modal/Modal';

type NotificationTooltipProps = {
  label?: string;
  size?: 'small' | 'medium' | 'large';
};

export function NotificationTooltip({ label, size }: NotificationTooltipProps) {
  const [sort, setSort] = useState('name');
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(0);

  useEffect(() => {
    const timer = window.setTimeout(() => setPage(0), 300);
    return () => window.clearTimeout(timer);
  }, [query]);

  const exportCsv = (rows: string[][]) => {
    const csv = rows.map(row => row.join(';')).join('\n');
    return new Blob([csv], { type: 'text/csv' });
  };

  const handleSort = (key: string) => {
    setSort(current => (current === key ? '-' + key : key));
  };

  const handleSearch = (value: string) => {
    setQuery(value.trim());
    setPage(0);
  };

  return (
    <span className="notification-tooltip">
      <IconButton size="small" />
      <Modal />
      <button type="button" onClick={() => handleSort('name')}>Sort: {sort}</button>
    </span>
  );
}
