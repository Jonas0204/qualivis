import { type ReactNode } from 'react';

type DividerProps = {
  children?: ReactNode;
  variant?: 'primary' | 'secondary' | 'ghost';
  size?: 'small' | 'medium' | 'large';
};

export function Divider({ children, variant, size }: DividerProps) {
  return (
    <div className="divider">
      {children}
    </div>
  );
}
