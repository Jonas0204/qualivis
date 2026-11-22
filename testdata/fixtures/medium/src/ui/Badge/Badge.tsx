import { type ReactNode } from 'react';
import { Box } from '../Box/Box';

type BadgeProps = {
  children?: ReactNode;
  variant?: 'primary' | 'secondary' | 'ghost';
  size?: 'small' | 'medium' | 'large';
};

export function Badge({ children, variant, size }: BadgeProps) {
  const formatDate = (value: string) => {
    const date = new Date(value);
    if (Number.isNaN(date.getTime())) {
      return '–';
    }
    return date.toLocaleDateString();
  };

  return (
    <div className="badge">
      <Box />
      {children}
    </div>
  );
}
