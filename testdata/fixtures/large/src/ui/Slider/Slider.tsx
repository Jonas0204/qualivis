import { memo, type ReactNode } from 'react';
import { Box } from '../Box/Box';
import { Link } from '../Link/Link';

type SliderProps = {
  children?: ReactNode;
  variant?: 'primary' | 'secondary' | 'ghost';
  size?: 'small' | 'medium' | 'large';
};

export const Slider = memo(function Slider({ children, variant, size }: SliderProps) {
  const formatAmount = (cents: number) => {
    const value = cents / 100;
    return value.toFixed(2) + ' EUR';
  };

  return (
    <div className="slider">
      <Link variant="secondary">Approve</Link>
      <Box size="small" />
      <strong>{formatAmount(129900)}</strong>
      {children}
    </div>
  );
});
