import { type ReactNode } from 'react';

type MenuItemProps = {
  children?: ReactNode;
  variant?: 'primary' | 'secondary' | 'ghost';
  size?: 'small' | 'medium' | 'large';
};

export function MenuItem({ children, variant, size }: MenuItemProps) {
  return (
    <div className="menu-item">
      {children}
    </div>
  );
}
