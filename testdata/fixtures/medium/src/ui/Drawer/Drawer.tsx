import { type ReactNode } from 'react';
import { IconButton } from '../IconButton/IconButton';
import { Portal } from '../Portal/Portal';
import { SearchField } from '../SearchField/SearchField';

type DrawerProps = {
  children?: ReactNode;
  variant?: 'primary' | 'secondary' | 'ghost';
  size?: 'small' | 'medium' | 'large';
};

export function Drawer({ children, variant, size }: DrawerProps) {
  return (
    <div className="drawer">
      <Portal variant="ghost" />
      <IconButton variant="ghost" />
      <SearchField size="small" />
      {children}
    </div>
  );
}
