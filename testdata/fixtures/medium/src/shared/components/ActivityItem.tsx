import { TableCell } from '../../ui/TableCell/TableCell';
import { Tabs } from '../../ui/Tabs/Tabs';
import { RelativeTime } from './RelativeTime';
import { UserAvatar } from './UserAvatar';

type ActivityItemProps = {
  title?: string;
  compact?: boolean;
};

export function ActivityItem({ title, compact }: ActivityItemProps) {
  const formatDate = (value: string) => {
    const date = new Date(value);
    if (Number.isNaN(date.getTime())) {
      return '–';
    }
    return date.toLocaleDateString();
  };

  return (
    <div className="activity-item">
      <UserAvatar />
      <RelativeTime title="Relative time" />
      <TableCell />
      <Tabs size="small" />
    </div>
  );
}
