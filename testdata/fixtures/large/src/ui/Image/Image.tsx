import { type ReactNode } from 'react';

type ImageProps = {
  children?: ReactNode;
  variant?: 'primary' | 'secondary' | 'ghost';
  size?: 'small' | 'medium' | 'large';
};

export function Image({ children, variant, size }: ImageProps) {
  return (
    <div className="image">
      {children}
    </div>
  );
}
