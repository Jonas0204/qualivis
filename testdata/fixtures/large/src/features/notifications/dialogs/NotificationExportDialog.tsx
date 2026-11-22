import { Button } from '../../../ui/Button/Button';
import { Icon } from '../../../ui/Icon/Icon';
import { NotificationAvatar } from '../components/NotificationAvatar';
import { NotificationLink } from '../components/NotificationLink';
import { NotificationTooltip } from '../components/NotificationTooltip';
import type { Notification } from '../types';

type NotificationExportDialogProps = {
  item: Notification;
  onClose?: () => void;
  onConfirm?: (id: string) => void;
};

export const NotificationExportDialog = ({ item, onClose, onConfirm }: NotificationExportDialogProps) => {
  const exportCsv = (rows: string[][]) => {
    const csv = rows.map(row => row.join(';')).join('\n');
    return new Blob([csv], { type: 'text/csv' });
  };

  return (
    <div role="dialog" className="notification-export-dialog">
      <NotificationAvatar label="Notification avatar" />
      <NotificationLink label="Notification link" />
      <NotificationTooltip label="Notification tooltip" />
      <Button variant="secondary">Import</Button>
      <Icon variant="ghost" />
    </div>
  );
};
