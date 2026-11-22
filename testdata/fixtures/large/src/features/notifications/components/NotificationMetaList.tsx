import { useState } from 'react';
import { FormField } from '../../../ui/FormField/FormField';
import { Inline } from '../../../ui/Inline/Inline';
import { Tabs } from '../../../ui/Tabs/Tabs';
import type { Notification } from '../types';
import { NotificationIdCell } from './cells/NotificationIdCell';
import { NotificationActionsMenu } from './NotificationActionsMenu';
import { NotificationTagChip } from './NotificationTagChip';

type NotificationMetaListProps = {
  item: Notification;
  onSelect?: (id: string) => void;
  compact?: boolean;
};

export function NotificationMetaList({ item, onSelect, compact }: NotificationMetaListProps) {
  const [open, setOpen] = useState(false);

  const handleOpen = () => {
    setOpen(true);
  };

  if (!item) {
    return null;
  }

  return (
    <article className="notification-meta-list">
      <NotificationIdCell value={item.id} />
      <NotificationActionsMenu />
      <NotificationTagChip label="Notification tag chip" />
      <FormField />
      <Inline variant="ghost" />
      <Tabs />
    </article>
  );
}
