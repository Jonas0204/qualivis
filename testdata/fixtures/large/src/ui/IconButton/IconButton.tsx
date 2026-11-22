import { forwardRef, type ReactNode } from 'react';
import { Box } from '../Box/Box';
import { Icon } from '../Icon/Icon';
import { VisuallyHidden } from '../VisuallyHidden/VisuallyHidden';

type IconButtonProps = {
  children?: ReactNode;
  variant?: 'primary' | 'secondary' | 'ghost';
  size?: 'small' | 'medium' | 'large';
};

export const IconButton = forwardRef<HTMLElement, IconButtonProps>(({ children, variant, size }, ref) => {
  const isOverdue = (dueAt: string) => {
    return new Date(dueAt).getTime() < Date.now();
  };

  return (
    <div className="icon-button" ref={ref}>
      <Icon variant="ghost" />
      <VisuallyHidden size="small" />
      <Box />
      {children}
    </div>
  );
});
