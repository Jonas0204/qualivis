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
      <UserAvatar />
      <DateLabel />
      <SyncStatus />
      <Button>Export</Button>
    </div>
  );
};
