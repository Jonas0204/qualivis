import { type ReactNode } from 'react';
import { Box } from '../Box/Box';
import { Stack } from '../Stack/Stack';

type PortalProps = {
  children?: ReactNode;
  variant?: 'primary' | 'secondary' | 'ghost';
  size?: 'small' | 'medium' | 'large';
};

export const Portal = ({ children, variant, size }: PortalProps) => {
  return (
    <div className="portal">
      <Box />
      <Stack />
      {children}
    </div>
  );
};
