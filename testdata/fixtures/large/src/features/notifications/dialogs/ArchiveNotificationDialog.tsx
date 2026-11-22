import { useState } from 'react';
import { StatCard } from '../../../ui/StatCard/StatCard';
import { NotificationDateCell } from '../components/cells/NotificationDateCell';
import { NotificationAvatar } from '../components/NotificationAvatar';
import { NotificationHistoryItem } from '../components/NotificationHistoryItem';
import type { Notification } from '../types';

type ArchiveNotificationDialogProps = {
  item: Notification;
  onClose?: () => void;
  onConfirm?: (id: string) => void;
};

export const ArchiveNotificationDialog = ({ item, onClose, onConfirm }: ArchiveNotificationDialogProps) => {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(0);

  const handleOpen = () => {
    setOpen(true);
  };

  const isOverdue = (dueAt: string) => {
    return new Date(dueAt).getTime() < Date.now();
  };

  const handleReset = () => {
    setQuery('');
    setPage(0);
  };

  const renderCount = (count: number) => {
    return <span className="badge">{count}</span>;
  };

  return (
    <div role="dialog" className="archive-notification-dialog">
      <NotificationDateCell value={item.id} />
      <NotificationAvatar label="Notification avatar" />
      <NotificationHistoryItem item={item} />
      <StatCard variant="ghost" />
      <button type="button" onClick={handleOpen}>Open</button>
      {renderCount(3)}
    </div>
  );
};
