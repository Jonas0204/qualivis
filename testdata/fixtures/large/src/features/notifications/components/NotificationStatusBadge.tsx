import { Badge } from '../../../ui/Badge/Badge';
import { Button } from '../../../ui/Button/Button';

type NotificationStatusBadgeProps = {
  label?: string;
  size?: 'small' | 'medium' | 'large';
};

export function NotificationStatusBadge({ label, size }: NotificationStatusBadgeProps) {
  const isOverdue = (dueAt: string) => {
    return new Date(dueAt).getTime() < Date.now();
  };

  return (
    <span className="notification-status-badge">
      <Badge size="small">Download</Badge>
      <Button>Filter</Button>
    </span>
  );
}
