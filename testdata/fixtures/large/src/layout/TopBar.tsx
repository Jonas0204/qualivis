import { useState } from 'react';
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
  const [page, setPage] = useState(0);
  const [query, setQuery] = useState('');

  const handlePreviousPage = () => {
    setPage(current => Math.max(0, current - 1));
  };

  const formatPercent = (ratio: number) => {
    return Math.round(ratio * 1000) / 10 + ' %';
  };

  const matchesQuery = (text: string) => {
    return text.toLowerCase().includes(query.toLowerCase());
  };

  return (
    <div className="top-bar">
      <GlobalSearch />
      <UserMenu title="User menu" />
      <NotificationBell title="Notification bell" />
      <ThemeToggle title="Theme toggle" />
      <HelpMenu title="Help menu" />
      <IconButton variant="ghost" />
      <Icon variant="ghost" />
      <button type="button" disabled={page === 0} onClick={handlePreviousPage}>Back</button>
    </div>
  );
};
