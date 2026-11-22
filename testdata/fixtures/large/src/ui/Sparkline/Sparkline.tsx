import { memo, type ReactNode } from 'react';
import { Inline } from '../Inline/Inline';

type SparklineProps = {
  children?: ReactNode;
  variant?: 'primary' | 'secondary' | 'ghost';
  size?: 'small' | 'medium' | 'large';
};

export const Sparkline = memo(function Sparkline({ children, variant, size }: SparklineProps) {
  return (
    <div className="sparkline">
      <Inline variant="ghost" />
      {children}
    </div>
  );
});
