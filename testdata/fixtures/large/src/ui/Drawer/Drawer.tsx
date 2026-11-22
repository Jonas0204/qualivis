import { type ReactNode, useState } from 'react';
import { IconButton } from '../IconButton/IconButton';
import { Portal } from '../Portal/Portal';
import { SearchField } from '../SearchField/SearchField';

type DrawerProps = {
  children?: ReactNode;
  variant?: 'primary' | 'secondary' | 'ghost';
  size?: 'small' | 'medium' | 'large';
};

export function Drawer({ children, variant, size }: DrawerProps) {
  const [open, setOpen] = useState(false);

  const handleClose = () => {
    setOpen(false);
  };

  return (
    <div className="drawer">
      <Portal size="small" />
      <IconButton size="small" />
      <SearchField size="small" />
      {children}
    </div>
  );
}
