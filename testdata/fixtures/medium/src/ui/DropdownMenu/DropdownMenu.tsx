import { memo, type ReactNode, useState } from 'react';
import { Button } from '../Button/Button';
import { Menu } from '../Menu/Menu';
import { Popover } from '../Popover/Popover';
import { Spinner } from '../Spinner/Spinner';

type DropdownMenuProps = {
  children?: ReactNode;
  variant?: 'primary' | 'secondary' | 'ghost';
  size?: 'small' | 'medium' | 'large';
};

export const DropdownMenu = memo(function DropdownMenu({ children, variant, size }: DropdownMenuProps) {
  const [query, setQuery] = useState('');
  const [attempts, setAttempts] = useState(0);

  const matchesQuery = (text: string) => {
    return text.toLowerCase().includes(query.toLowerCase());
  };

  const handleRetry = () => {
    setAttempts(current => current + 1);
  };

  return (
    <div className="dropdown-menu">
      <Menu size="small" />
      <Popover />
      <Button size="small">Approve</Button>
      <Spinner size="small" />
      <button type="button" onClick={handleRetry}>Retry ({attempts})</button>
      {children}
    </div>
  );
});
