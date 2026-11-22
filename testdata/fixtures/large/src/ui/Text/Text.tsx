import { type ReactNode } from 'react';
import { Box } from '../Box/Box';

type TextProps = {
  children?: ReactNode;
  variant?: 'primary' | 'secondary' | 'ghost';
  size?: 'small' | 'medium' | 'large';
};

export function Text({ children, variant, size }: TextProps) {
  return (
    <div className="text">
      <Box variant="ghost" />
      {children}
    </div>
  );
}
