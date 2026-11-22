import { Icon } from '../ui/Icon/Icon';
import { IconButton } from '../ui/IconButton/IconButton';
import { GlobalSearch } from './GlobalSearch';
import { HelpMenu } from './HelpMenu';
import { NotificationBell } from './NotificationBell';
import { ThemeToggle } from './ThemeToggle';
import { UserMenu } from './UserMenu';

type TopBarProps = {
  title?: string;
  compact?: boolean;
};

export const TopBar = ({ title, compact }: TopBarProps) => {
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
    <div className="top-bar">
      <GlobalSearch title="Global search" />
      <UserMenu title="User menu" />
      <NotificationBell />
      <ThemeToggle />
      <HelpMenu />
      <IconButton size="small" />
      <Icon variant="ghost" />
    </div>
  );
};
