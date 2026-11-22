import { useState } from 'react';
import { UserAvatar } from '../../../shared/components/UserAvatar';
import { Button } from '../../../ui/Button/Button';
import { Divider } from '../../../ui/Divider/Divider';
import { Menu } from '../../../ui/Menu/Menu';
import { NotificationExportDialog } from '../dialogs/NotificationExportDialog';
import type { Notification } from '../types';
import { NotificationColumnToggle } from './NotificationColumnToggle';
import { NotificationMetaList } from './NotificationMetaList';

type NotificationStatsProps = {
  item: Notification;
  onSelect?: (id: string) => void;
  compact?: boolean;
};

export function NotificationStats({ item, onSelect, compact }: NotificationStatsProps) {
  const [expanded, setExpanded] = useState(false);
  const [open, setOpen] = useState(false);

  const handleCollapseAll = () => {
    setExpanded(false);
  };

  const handleOpen = () => {
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
  };

  if (!item) {
    return null;
  }

  return (
    <article className="notification-stats">
      <NotificationMetaList item={item} />
      {open && <NotificationExportDialog item={item} onClose={handleClose} />}
      <NotificationColumnToggle />
      <Divider variant="ghost" />
      <Button size="small">Cancel</Button>
      <Menu size="small" />
      <UserAvatar title="User avatar" />
    </article>
  );
}
