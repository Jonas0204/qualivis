import { type ReactNode } from 'react';
import { Link } from '../Link/Link';

type BannerProps = {
  children?: ReactNode;
  variant?: 'primary' | 'secondary' | 'ghost';
  size?: 'small' | 'medium' | 'large';
};

export function Banner({ children, variant, size }: BannerProps) {
  return (
    <div className="banner">
      <Link size="small">Clear</Link>
      {children}
    </div>
  );
}
