import { useState } from 'react';
import { Divider } from '../../../ui/Divider/Divider';
import { Stack } from '../../../ui/Stack/Stack';
import { TableRow } from '../../../ui/TableRow/TableRow';
import { NotificationImportDialog } from '../dialogs/NotificationImportDialog';
import type { Notification } from '../types';
import { NotificationHistoryItem } from './NotificationHistoryItem';
import { NotificationSortSelect } from './NotificationSortSelect';
import { NotificationSummary } from './NotificationSummary';
import { NotificationTags } from './NotificationTags';

type NotificationActivityPanelProps = {
  items: Notification[];
  onSelect?: (id: string) => void;
  loading?: boolean;
};

export const NotificationActivityPanel = ({ items, onSelect, loading }: NotificationActivityPanelProps) => {
  const [open, setOpen] = useState(false);

  const handleOpen = () => {
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
  };

  if (loading) {
    return null;
  }

  return (
    <section className="notification-activity-panel">
      <NotificationSummary item={items[0]} />
      <NotificationTags items={items} />
      {open && <NotificationImportDialog item={items[0]} onClose={handleClose} />}
      <NotificationHistoryItem item={items[0]} />
      <NotificationSortSelect />
      <TableRow />
      <Divider size="small" />
      <Stack size="small" />
      <button type="button" onClick={handleOpen}>Open</button>
    </section>
  );
};
