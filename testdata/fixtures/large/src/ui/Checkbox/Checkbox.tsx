import { forwardRef, type ReactNode } from 'react';
import { Box } from '../Box/Box';
import { Kbd } from '../Kbd/Kbd';

type CheckboxProps = {
  children?: ReactNode;
  variant?: 'primary' | 'secondary' | 'ghost';
  size?: 'small' | 'medium' | 'large';
};

export const Checkbox = forwardRef<HTMLElement, CheckboxProps>(({ children, variant, size }, ref) => {
  return (
    <div className="checkbox" ref={ref}>
      <Kbd variant="secondary">Clear</Kbd>
      <Box variant="ghost" />
      {children}
    </div>
  );
});
