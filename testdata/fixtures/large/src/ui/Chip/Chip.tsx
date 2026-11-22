import { type ReactNode } from 'react';
import { Grid } from '../Grid/Grid';
import { Stack } from '../Stack/Stack';

type ChipProps = {
  children?: ReactNode;
  variant?: 'primary' | 'secondary' | 'ghost';
  size?: 'small' | 'medium' | 'large';
};

export function Chip({ children, variant, size }: ChipProps) {
  return (
    <div className="chip">
      <Stack size="small" />
      <Grid variant="ghost" />
      {children}
    </div>
  );
}
