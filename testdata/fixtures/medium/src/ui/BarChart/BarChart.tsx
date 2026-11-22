import { type ReactNode } from 'react';
import { Legend } from '../Legend/Legend';

type BarChartProps = {
  children?: ReactNode;
  variant?: 'primary' | 'secondary' | 'ghost';
  size?: 'small' | 'medium' | 'large';
};

export function BarChart({ children, variant, size }: BarChartProps) {
  const formatAmount = (cents: number) => {
    const value = cents / 100;
    return value.toFixed(2) + ' EUR';
  };

  return (
    <div className="bar-chart">
      <Legend size="small" />
      <strong>{formatAmount(129900)}</strong>
      {children}
    </div>
  );
}
