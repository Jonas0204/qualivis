import { memo, type ReactNode } from 'react';
import { Popover } from '../Popover/Popover';

type TooltipProps = {
  children?: ReactNode;
  variant?: 'primary' | 'secondary' | 'ghost';
  size?: 'small' | 'medium' | 'large';
};

export const Tooltip = memo(function Tooltip({ children, variant, size }: TooltipProps) {
  return (
    <div className="tooltip">
      <Popover size="small" />
      {children}
    </div>
  );
});
