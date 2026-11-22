import { type ReactNode } from 'react';
import { Box } from '../Box/Box';

type KbdProps = {
  children?: ReactNode;
  variant?: 'primary' | 'secondary' | 'ghost';
  size?: 'small' | 'medium' | 'large';
};

export const Kbd = ({ children, variant, size }: KbdProps) => {
  return (
    <div className="kbd">
      <Box variant="ghost" />
      {children}
    </div>
  );
};
