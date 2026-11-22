import { type ReactNode } from 'react';
import { Box } from '../Box/Box';

type ProgressCircleProps = {
  children?: ReactNode;
  variant?: 'primary' | 'secondary' | 'ghost';
  size?: 'small' | 'medium' | 'large';
};

export function ProgressCircle({ children, variant, size }: ProgressCircleProps) {
  return (
    <div className="progress-circle">
      <Box variant="ghost" />
      {children}
    </div>
  );
}
