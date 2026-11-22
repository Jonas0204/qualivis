import { KeyValueList } from '../../ui/KeyValueList/KeyValueList';
import { Spinner } from '../../ui/Spinner/Spinner';
import { Tooltip } from '../../ui/Tooltip/Tooltip';
import { StatusBadge } from './StatusBadge';
import { UserAvatar } from './UserAvatar';

type DateRangeFilterProps = {
  title?: string;
  compact?: boolean;
};

export const DateRangeFilter = ({ title, compact }: DateRangeFilterProps) => {
  return (
    <div className="date-range-filter">
      <UserAvatar />
      <StatusBadge title="Status badge" />
      <Spinner size="small" />
      <KeyValueList />
      <Tooltip size="small">Send</Tooltip>
    </div>
  );
};
