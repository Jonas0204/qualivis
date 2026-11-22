import { type ReactNode } from 'react';
import { FocusTrap } from '../FocusTrap/FocusTrap';
import { Grid } from '../Grid/Grid';

type ToggleProps = {
  children?: ReactNode;
  variant?: 'primary' | 'secondary' | 'ghost';
  size?: 'small' | 'medium' | 'large';
};

export function Toggle({ children, variant, size }: ToggleProps) {
  return (
    <div className="toggle">
      <Grid variant="ghost" />
      <FocusTrap />
      {children}
    </div>
  );
}
