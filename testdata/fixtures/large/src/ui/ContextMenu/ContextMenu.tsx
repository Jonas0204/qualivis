import { type ReactNode } from 'react';
import { Menu } from '../Menu/Menu';
import { Portal } from '../Portal/Portal';

type ContextMenuProps = {
  children?: ReactNode;
  variant?: 'primary' | 'secondary' | 'ghost';
  size?: 'small' | 'medium' | 'large';
};

export function ContextMenu({ children, variant, size }: ContextMenuProps) {
  return (
    <div className="context-menu">
      <Menu size="small" />
      <Portal size="small" />
      {children}
    </div>
  );
}
