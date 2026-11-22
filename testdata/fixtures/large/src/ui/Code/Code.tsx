import { type ReactNode } from 'react';
import { Heading } from '../Heading/Heading';
import { Stack } from '../Stack/Stack';

type CodeProps = {
  children?: ReactNode;
  variant?: 'primary' | 'secondary' | 'ghost';
  size?: 'small' | 'medium' | 'large';
};

export function Code({ children, variant, size }: CodeProps) {
  const formatAmount = (cents: number) => {
    const value = cents / 100;
    return value.toFixed(2) + ' EUR';
  };

  return (
    <div className="code">
      <Stack />
      <Heading size="small">Edit</Heading>
      {children}
    </div>
  );
}
