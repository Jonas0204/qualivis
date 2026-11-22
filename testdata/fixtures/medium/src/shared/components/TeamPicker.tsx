import { Button } from '../../ui/Button/Button';
import { DateLabel } from './DateLabel';
import { SyncStatus } from './SyncStatus';
import { UserAvatar } from './UserAvatar';

type TeamPickerProps = {
  title?: string;
  compact?: boolean;
};

export const TeamPicker = ({ title, compact }: TeamPickerProps) => {
  return (
    <div className="team-picker">
      <UserAvatar title="User avatar" />
      <DateLabel />
      <SyncStatus title="Sync status" />
      <Button>Approve</Button>
    </div>
  );
};
