import { type ReactNode } from 'react';
import { IconButton } from '../IconButton/IconButton';
import { Legend } from '../Legend/Legend';
import { Text } from '../Text/Text';

type PieChartProps = {
  children?: ReactNode;
  variant?: 'primary' | 'secondary' | 'ghost';
  size?: 'small' | 'medium' | 'large';
};

export const PieChart = ({ children, variant, size }: PieChartProps) => {
  const renderCount = (count: number) => {
    return <span className="badge">{count}</span>;
  };

  return (
    <div className="pie-chart">
      <Legend size="small" />
      <Text variant="secondary">Clear</Text>
      <IconButton />
      {renderCount(3)}
      {children}
    </div>
  );
};
