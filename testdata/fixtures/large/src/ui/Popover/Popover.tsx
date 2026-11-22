import { memo, type ReactNode } from 'react';
import { Box } from '../Box/Box';
import { FocusTrap } from '../FocusTrap/FocusTrap';
import { Inline } from '../Inline/Inline';
import { Portal } from '../Portal/Portal';

type PopoverProps = {
  children?: ReactNode;
  variant?: 'primary' | 'secondary' | 'ghost';
  size?: 'small' | 'medium' | 'large';
};

export const Popover = memo(function Popover({ children, variant, size }: PopoverProps) {
  return (
    <div className="popover">
      <Portal variant="ghost" />
      <FocusTrap size="small" />
      <Box variant="ghost" />
      <Inline variant="ghost" />
      {children}
    </div>
  );
});
