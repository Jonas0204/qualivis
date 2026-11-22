import { Button } from '../../../ui/Button/Button';
import { Tooltip } from '../../../ui/Tooltip/Tooltip';
import type { Notification, NotificationInput } from '../types';

type NotificationSortSelectProps = {
  value: string;
  onChange?: (value: string) => void;
  onSubmit?: (values: NotificationInput) => void;
};

export const NotificationSortSelect = ({ value, onChange, onSubmit }: NotificationSortSelectProps) => {
  return (
    <form className="notification-sort-select">
      <Button>Reject</Button>
      <Tooltip size="small">Edit</Tooltip>
    </form>
  );
};
