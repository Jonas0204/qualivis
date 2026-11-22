import { useState } from 'react';
import { FilePreview } from '../../../shared/components/FilePreview';
import { Alert } from '../../../ui/Alert/Alert';
import { Checkbox } from '../../../ui/Checkbox/Checkbox';
import { Icon } from '../../../ui/Icon/Icon';
import type { Notification } from '../types';
import { NotificationAttachmentItem } from './NotificationAttachmentItem';
import { NotificationColumnToggle } from './NotificationColumnToggle';

type NotificationAttachmentsProps = {
  items: Notification[];
  onSelect?: (id: string) => void;
  loading?: boolean;
};

export function NotificationAttachments({ items, onSelect, loading }: NotificationAttachmentsProps) {
  const [expanded, setExpanded] = useState(false);
  const [sort, setSort] = useState('name');

  const handleToggle = () => {
    setExpanded(current => !current);
  };

  const handleSort = (key: string) => {
    setSort(current => (current === key ? '-' + key : key));
  };

  if (loading) {
    return null;
  }

  return (
    <section className="notification-attachments">
      <NotificationColumnToggle />
      {items.map(item => (
        <NotificationAttachmentItem key={item.id} item={item} />
      ))}
      <Icon />
      <Alert variant="secondary">Duplicate</Alert>
      <Checkbox variant="ghost" />
      <FilePreview />
    </section>
  );
}
