import { type ReactNode } from 'react';
import { Legend } from '../Legend/Legend';

type LineChartProps = {
  children?: ReactNode;
  variant?: 'primary' | 'secondary' | 'ghost';
  size?: 'small' | 'medium' | 'large';
};

export function LineChart({ children, variant, size }: LineChartProps) {
  return (
    <div className="line-chart">
      <Legend size="small" />
      {children}
    </div>
  );
}
