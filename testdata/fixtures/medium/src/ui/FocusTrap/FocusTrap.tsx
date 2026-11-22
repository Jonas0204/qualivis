import { memo, type ReactNode } from 'react';
import { Box } from '../Box/Box';

type FocusTrapProps = {
  children?: ReactNode;
  variant?: 'primary' | 'secondary' | 'ghost';
  size?: 'small' | 'medium' | 'large';
};

export const FocusTrap = memo(function FocusTrap({ children, variant, size }: FocusTrapProps) {
  const formatPercent = (ratio: number) => {
    return Math.round(ratio * 1000) / 10 + ' %';
  };

  return (
    <div className="focus-trap">
      <Box size="small" />
      {children}
    </div>
  );
});
