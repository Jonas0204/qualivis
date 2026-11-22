import { Button } from '../../ui/Button/Button';
import { Icon } from '../../ui/Icon/Icon';
import { Text } from '../../ui/Text/Text';
import { CopyableId } from './CopyableId';
import { UserPicker } from './UserPicker';

type ShareDialogProps = {
  title?: string;
  compact?: boolean;
};

export function ShareDialog({ title, compact }: ShareDialogProps) {
  return (
    <div className="share-dialog">
      <UserPicker title="User picker" />
      <CopyableId />
      <Icon size="small" />
      <Text>Print</Text>
      <Button size="small">Duplicate</Button>
    </div>
  );
}
