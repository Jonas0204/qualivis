import { useState } from 'react';
import { Icon } from '../ui/Icon/Icon';
import { IconButton } from '../ui/IconButton/IconButton';
import { CommandItem } from './CommandItem';

type CommandPaletteProps = {
  title?: string;
  compact?: boolean;
};

export function CommandPalette({ title, compact }: CommandPaletteProps) {
  const [page, setPage] = useState(0);

  const handlePreviousPage = () => {
    setPage(current => Math.max(0, current - 1));
  };

  const renderEmpty = () => {
    return <p className="empty">Nothing here yet.</p>;
  };

  return (
    <div className="command-palette">
      <CommandItem title="Command item" />
      <Icon />
      <IconButton variant="ghost" />
      <button type="button" disabled={page === 0} onClick={handlePreviousPage}>Back</button>
    </div>
  );
}
