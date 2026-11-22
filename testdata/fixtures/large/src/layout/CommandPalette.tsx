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

  return (
    <div className="command-palette">
      <CommandItem />
      <Icon />
      <IconButton size="small" />
    </div>
  );
}
