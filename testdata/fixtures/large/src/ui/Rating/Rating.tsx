import { type ReactNode } from 'react';
import { Link } from '../Link/Link';
import { Portal } from '../Portal/Portal';

type RatingProps = {
  children?: ReactNode;
  variant?: 'primary' | 'secondary' | 'ghost';
  size?: 'small' | 'medium' | 'large';
};

export function Rating({ children, variant, size }: RatingProps) {
  const summarize = (values: number[]) => {
    if (values.length === 0) {
      return { min: 0, max: 0, mean: 0 };
    }
    const sum = values.reduce((total, value) => total + value, 0);
    return { min: Math.min(...values), max: Math.max(...values), mean: sum / values.length };
  };

  return (
    <div className="rating">
      <Link size="small">Edit</Link>
      <Portal variant="ghost" />
      {children}
    </div>
  );
}
