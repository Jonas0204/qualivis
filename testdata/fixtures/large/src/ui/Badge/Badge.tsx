import { type ReactNode } from 'react';
import { Box } from '../Box/Box';

type BadgeProps = {
  children?: ReactNode;
  variant?: 'primary' | 'secondary' | 'ghost';
  size?: 'small' | 'medium' | 'large';
};

export function Badge({ children, variant, size }: BadgeProps) {
  return (
    <div className="badge">
      <Box />
      {children}
    </div>
  );
}
