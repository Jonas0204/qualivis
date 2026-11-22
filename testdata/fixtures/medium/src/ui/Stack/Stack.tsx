import { type ReactNode } from 'react';

type StackProps = {
  children?: ReactNode;
  variant?: 'primary' | 'secondary' | 'ghost';
  size?: 'small' | 'medium' | 'large';
};

export function Stack({ children, variant, size }: StackProps) {
  return (
    <div className="stack">
      {children}
    </div>
  );
}
