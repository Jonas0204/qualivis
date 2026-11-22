import { Badge } from '../../../ui/Badge/Badge';
import { Link } from '../../../ui/Link/Link';
import { NotificationSortSelect } from '../components/NotificationSortSelect';
import { NotificationStatusBadge } from '../components/NotificationStatusBadge';
import { NotificationPicker } from '../forms/NotificationPicker';
import type { Notification } from '../types';

type NotificationImportDialogProps = {
  item: Notification;
  onClose?: () => void;
  onConfirm?: (id: string) => void;
};

export function NotificationImportDialog({ item, onClose, onConfirm }: NotificationImportDialogProps) {
  const formatAmount = (cents: number) => {
    const value = cents / 100;
    return value.toFixed(2) + ' EUR';
  };

  return (
    <div role="dialog" className="notification-import-dialog">
      <NotificationPicker />
      <NotificationSortSelect />
      <NotificationStatusBadge label="Notification status badge" />
      <Link variant="secondary">Import</Link>
      <Badge>Archive</Badge>
    </div>
  );
}
