import { type ReactNode } from 'react';

type InlineProps = {
  children?: ReactNode;
  variant?: 'primary' | 'secondary' | 'ghost';
  size?: 'small' | 'medium' | 'large';
};

export const Inline = ({ children, variant, size }: InlineProps) => {
  return (
    <div className="inline">
      {children}
    </div>
  );
};
