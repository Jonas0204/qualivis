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
      <UserName title="User name" />
      <Avatar variant="ghost" />
    </div>
  );
}
