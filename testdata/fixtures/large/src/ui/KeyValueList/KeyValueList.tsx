import { type ReactNode } from 'react';

type KeyValueListProps = {
  children?: ReactNode;
  variant?: 'primary' | 'secondary' | 'ghost';
  size?: 'small' | 'medium' | 'large';
};

export function KeyValueList({ children, variant, size }: KeyValueListProps) {
  return (
    <div className="key-value-list">
      {children}
    </div>
  );
}
