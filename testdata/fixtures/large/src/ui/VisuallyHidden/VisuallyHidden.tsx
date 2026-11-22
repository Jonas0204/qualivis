import { type ReactNode } from 'react';

type VisuallyHiddenProps = {
  children?: ReactNode;
  variant?: 'primary' | 'secondary' | 'ghost';
  size?: 'small' | 'medium' | 'large';
};

export const VisuallyHidden = ({ children, variant, size }: VisuallyHiddenProps) => {
  return (
    <div className="visually-hidden">
      {children}
    </div>
  );
};
