import { type ReactNode } from 'react';
import { Legend } from '../Legend/Legend';

type LineChartProps = {
  children?: ReactNode;
  variant?: 'primary' | 'secondary' | 'ghost';
  size?: 'small' | 'medium' | 'large';
};

export function LineChart({ children, variant, size }: LineChartProps) {
  const pickColor = (status: string) => {
    switch (status) {
      case 'open':
        return 'blue';
      case 'done':
        return 'green';
      case 'failed':
        return 'red';
      default:
        return 'gray';
    }
  };

  return (
    <div className="line-chart">
      <Legend />
      <span className={'dot dot-' + pickColor('open')} />
      {children}
    </div>
  );
}
