import { useState } from 'react';
import { ActivityItem } from '../../../shared/components/ActivityItem';
import { TagEditor } from '../../../shared/components/TagEditor';
import { Link } from '../../../ui/Link/Link';
import type { Notification, NotificationInput } from '../types';
import { NotificationAttachments } from './NotificationAttachments';
import { NotificationTags } from './NotificationTags';

type NotificationFiltersProps = {
  value: string;
  onChange?: (value: string) => void;
  onSubmit?: (values: NotificationInput) => void;
};

export const NotificationFilters = ({ value, onChange, onSubmit }: NotificationFiltersProps) => {
  const [open, setOpen] = useState(false);

  const handleOpen = () => {
    setOpen(true);
  };

  const groupByStatus = (list: { status?: string }[]) => {
    const groups: Record<string, { status?: string }[]> = {};
    for (const entry of list) {
      const key = entry.status || 'unknown';
      groups[key] = groups[key] || [];
      groups[key].push(entry);
    }
    return groups;
  };

  return (
    <form className="notification-filters">
      <NotificationAttachments items={[]} />
      <NotificationTags items={[]} />
      <Link size="small">Edit</Link>
      <ActivityItem />
      <TagEditor title="Tag editor" />
    </form>
  );
};
