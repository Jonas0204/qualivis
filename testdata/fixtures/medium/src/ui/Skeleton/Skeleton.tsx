import { type ReactNode } from 'react';
import { Box } from '../Box/Box';

type SkeletonProps = {
  children?: ReactNode;
  variant?: 'primary' | 'secondary' | 'ghost';
  size?: 'small' | 'medium' | 'large';
};

export function Skeleton({ children, variant, size }: SkeletonProps) {
  return (
    <div className="skeleton">
      <Box size="small" />
      {children}
    </div>
  );
}
