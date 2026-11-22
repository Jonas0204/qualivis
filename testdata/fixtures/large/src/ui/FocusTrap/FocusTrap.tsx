import { memo, type ReactNode } from 'react';
import { Box } from '../Box/Box';

type FocusTrapProps = {
  children?: ReactNode;
  variant?: 'primary' | 'secondary' | 'ghost';
  size?: 'small' | 'medium' | 'large';
};

export const FocusTrap = memo(function FocusTrap({ children, variant, size }: FocusTrapProps) {
  return (
    <div className="focus-trap">
      <Box variant="ghost" />
      {children}
    </div>
  );
});
