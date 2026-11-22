import { useState } from 'react';
import { DateRangeFilter } from '../../../shared/components/DateRangeFilter';
import { Alert } from '../../../ui/Alert/Alert';
import type { Notification } from '../types';
import { NotificationLink } from './NotificationLink';
import { NotificationSkeletonRow } from './NotificationSkeletonRow';
import { NotificationSortSelect } from './NotificationSortSelect';

type NotificationPreviewProps = {
  item: Notification;
  onSelect?: (id: string) => void;
  compact?: boolean;
};

export const NotificationPreview = ({ item, onSelect, compact }: NotificationPreviewProps) => {
  const [expanded, setExpanded] = useState(false);

  const handleToggle = () => {
    setExpanded(current => !current);
  };

  if (!item) {
    return null;
  }

  return (
    <article className="notification-preview">
      <NotificationLink label="Notification link" />
      <NotificationSortSelect />
      <NotificationSkeletonRow label="Notification skeleton row" />
      <Alert>Duplicate</Alert>
      <DateRangeFilter title="Date range filter" />
      <button type="button" aria-expanded={expanded} onClick={handleToggle}>More</button>
    </article>
  );
};
