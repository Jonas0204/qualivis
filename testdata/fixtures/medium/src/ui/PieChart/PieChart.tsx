import { type ReactNode, useState } from 'react';
import { IconButton } from '../IconButton/IconButton';
import { Legend } from '../Legend/Legend';
import { Text } from '../Text/Text';

type PieChartProps = {
  children?: ReactNode;
  variant?: 'primary' | 'secondary' | 'ghost';
  size?: 'small' | 'medium' | 'large';
};

export const PieChart = ({ children, variant, size }: PieChartProps) => {
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(0);

  const formatCount = (count: number) => {
    if (count === 0) {
      return 'none';
    }
    return count > 999 ? Math.round(count / 100) / 10 + 'k' : String(count);
  };

  const handleReset = () => {
    setQuery('');
    setPage(0);
  };

  return (
    <div className="pie-chart">
      <Legend size="small" />
      <Text size="small">Cancel</Text>
      <IconButton size="small" />
      <button type="button" onClick={handleReset}>Reset</button>
      {children}
    </div>
  );
};
