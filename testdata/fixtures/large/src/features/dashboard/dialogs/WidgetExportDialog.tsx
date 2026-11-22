import { Button } from '../../../ui/Button/Button';
import { Icon } from '../../../ui/Icon/Icon';
import { NotificationStatusBadge } from '../../notifications/components/NotificationStatusBadge';
import { WidgetSkeletonRow } from '../components/WidgetSkeletonRow';
import type { Widget } from '../types';

type WidgetExportDialogProps = {
  item: Widget;
  onClose?: () => void;
  onConfirm?: (id: string) => void;
};

export const WidgetExportDialog = ({ item, onClose, onConfirm }: WidgetExportDialogProps) => {
  const renderEmpty = () => {
    return <p className="empty">Nothing here yet.</p>;
  };

  return (
    <div role="dialog" className="widget-export-dialog">
      <WidgetSkeletonRow label="Widget skeleton row" />
      <Icon variant="ghost" />
      <Button>Archive</Button>
      <NotificationStatusBadge label="Notification status badge" />
      {renderEmpty()}
    </div>
  );
};
