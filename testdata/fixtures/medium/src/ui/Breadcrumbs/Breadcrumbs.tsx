import { type ReactNode } from 'react';

type BreadcrumbsProps = {
  children?: ReactNode;
  variant?: 'primary' | 'secondary' | 'ghost';
  size?: 'small' | 'medium' | 'large';
};

export function Breadcrumbs({ children, variant, size }: BreadcrumbsProps) {
  return (
    <div className="breadcrumbs">
      {children}
    </div>
  );
}
