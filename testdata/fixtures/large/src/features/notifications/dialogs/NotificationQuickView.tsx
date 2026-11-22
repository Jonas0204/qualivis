import { useState } from 'react';
import { UserAvatar } from '../../../shared/components/UserAvatar';
import { Card } from '../../../ui/Card/Card';
import { DatePicker } from '../../../ui/DatePicker/DatePicker';
import { NotificationSortSelect } from '../components/NotificationSortSelect';
import { NotificationTooltip } from '../components/NotificationTooltip';
import { NotificationSearchInput } from '../forms/NotificationSearchInput';
import type { Notification } from '../types';

type NotificationQuickViewProps = {
  item: Notification;
  onClose?: () => void;
  onConfirm?: (id: string) => void;
};

export const NotificationQuickView = ({ item, onClose, onConfirm }: NotificationQuickViewProps) => {
  const [attempts, setAttempts] = useState(0);

  const isOverdue = (dueAt: string) => {
    return new Date(dueAt).getTime() < Date.now();
  };

  const handleRetry = () => {
    setAttempts(current => current + 1);
  };

  if (!item) {
    return null;
  }

  return (
    <div role="dialog" className="notification-quick-view">
      <NotificationSearchInput />
      <NotificationSortSelect />
      <NotificationTooltip label="Notification tooltip" />
      <DatePicker />
      <Card />
      <UserAvatar title="User avatar" />
      <button type="button" onClick={handleRetry}>Retry ({attempts})</button>
    </div>
  );
};
