import { type ReactNode } from 'react';
import { Box } from '../Box/Box';
import { Stack } from '../Stack/Stack';

type PortalProps = {
  children?: ReactNode;
  variant?: 'primary' | 'secondary' | 'ghost';
  size?: 'small' | 'medium' | 'large';
};

export const Portal = ({ children, variant, size }: PortalProps) => {
  const formatDate = (value: string) => {
    const date = new Date(value);
    if (Number.isNaN(date.getTime())) {
      return '–';
    }
    return date.toLocaleDateString();
  };

  return (
    <div className="portal">
      <Box variant="ghost" />
      <Stack />
      <time>{formatDate('2024-03-01')}</time>
      {children}
    </div>
  );
};
