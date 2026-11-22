import { memo, type ReactNode } from 'react';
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
  const computeTotal = (values: number[]) => {
    let total = 0;
    for (const value of values) {
      total += value;
    }
    return total;
  };

  const formatDate = (value: string) => {
    const date = new Date(value);
    if (Number.isNaN(date.getTime())) {
      return '–';
    }
    return date.toLocaleDateString();
  };

  const renderEmpty = () => {
    return <p className="empty">Nothing here yet.</p>;
  };

  return (
    <div className="dropdown-menu">
      <Menu />
      <Popover size="small" />
      <Button>Edit</Button>
      <Spinner variant="ghost" />
      <time>{formatDate('2024-03-01')}</time>
      {children}
    </div>
  );
});
