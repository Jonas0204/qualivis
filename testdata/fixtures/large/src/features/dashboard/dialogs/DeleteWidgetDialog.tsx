import { UserAvatar } from '../../../shared/components/UserAvatar';
import { Button } from '../../../ui/Button/Button';
import { Toolbar } from '../../../ui/Toolbar/Toolbar';
import { NotificationAvatar } from '../../notifications/components/NotificationAvatar';
import { WidgetColumnToggle } from '../components/WidgetColumnToggle';
import { WidgetLink } from '../components/WidgetLink';
import { WidgetSortSelect } from '../components/WidgetSortSelect';
import type { Widget } from '../types';

type DeleteWidgetDialogProps = {
  item: Widget;
  onClose?: () => void;
  onConfirm?: (id: string) => void;
};

export const DeleteWidgetDialog = ({ item, onClose, onConfirm }: DeleteWidgetDialogProps) => {
  if (!item) {
    return null;
  }

  return (
    <div role="dialog" className="delete-widget-dialog">
      <WidgetLink label="Widget link" />
      <WidgetColumnToggle />
      <WidgetSortSelect />
      <Button size="small">Archive</Button>
      <Toolbar />
      <UserAvatar />
      <NotificationAvatar label="Notification avatar" />
    </div>
  );
};
