import { Button } from '../../../ui/Button/Button';

type NotificationActionsMenuProps = {
  onAction?: (action: string) => void;
  disabled?: boolean;
};

export const NotificationActionsMenu = ({ onAction, disabled }: NotificationActionsMenuProps) => {
  const groupByStatus = (list: { status?: string }[]) => {
    const groups: Record<string, { status?: string }[]> = {};
    for (const entry of list) {
      const key = entry.status || 'unknown';
      groups[key] = groups[key] || [];
      groups[key].push(entry);
    }
    return groups;
  };

  return (
    <div role="toolbar" className="notification-actions-menu">
      <Button size="small">Cancel</Button>
    </div>
  );
};
