import { type ReactNode } from 'react';
import { Legend } from '../Legend/Legend';

type BarChartProps = {
  children?: ReactNode;
  variant?: 'primary' | 'secondary' | 'ghost';
  size?: 'small' | 'medium' | 'large';
};

export function BarChart({ children, variant, size }: BarChartProps) {
  const formatPercent = (ratio: number) => {
    return Math.round(ratio * 1000) / 10 + ' %';
  };

  return (
    <div className="bar-chart">
      <Legend variant="ghost" />
      {children}
    </div>
  );
}
