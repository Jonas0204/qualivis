import { Avatar } from '../../ui/Avatar/Avatar';
import { UserAvatar } from './UserAvatar';
import { UserName } from './UserName';

type SortMenuProps = {
  title?: string;
  compact?: boolean;
};

export function SortMenu({ title, compact }: SortMenuProps) {
  return (
    <div className="sort-menu">
      <UserAvatar title="User avatar" />
      <UserName />
      <Avatar variant="ghost" />
    </div>
  );
}
