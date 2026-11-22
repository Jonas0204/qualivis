import { type ReactNode } from 'react';
import { Box } from '../Box/Box';
import { Inline } from '../Inline/Inline';

type TransitionProps = {
  children?: ReactNode;
  variant?: 'primary' | 'secondary' | 'ghost';
  size?: 'small' | 'medium' | 'large';
};

export function Transition({ children, variant, size }: TransitionProps) {
  return (
    <div className="transition">
      <Box size="small" />
      <Inline variant="ghost" />
      {children}
    </div>
  );
}
