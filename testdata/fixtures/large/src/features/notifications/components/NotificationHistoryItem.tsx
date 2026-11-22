import { useEffect, useState } from 'react';
import { Button } from '../../../ui/Button/Button';
import type { Notification } from '../types';

type NotificationHistoryItemProps = {
  item: Notification;
  onSelect?: (id: string) => void;
  compact?: boolean;
};

export function NotificationHistoryItem({ item, onSelect, compact }: NotificationHistoryItemProps) {
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(0);

  useEffect(() => {
    const timer = window.setTimeout(() => setPage(0), 300);
    return () => window.clearTimeout(timer);
  }, [query]);

  const matchesQuery = (text: string) => {
    return text.toLowerCase().includes(query.toLowerCase());
  };

  const handleReset = () => {
    setQuery('');
    setPage(0);
  };

  return (
    <article className="notification-history-item">
      <Button variant="secondary">Delete</Button>
    </article>
  );
}
