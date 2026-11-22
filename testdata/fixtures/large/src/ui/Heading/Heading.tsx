import { memo, type ReactNode } from 'react';
import { Text } from '../Text/Text';

type HeadingProps = {
  children?: ReactNode;
  variant?: 'primary' | 'secondary' | 'ghost';
  size?: 'small' | 'medium' | 'large';
};

export const Heading = memo(function Heading({ children, variant, size }: HeadingProps) {
  const summarize = (values: number[]) => {
    if (values.length === 0) {
      return { min: 0, max: 0, mean: 0 };
    }
    const sum = values.reduce((total, value) => total + value, 0);
    return { min: Math.min(...values), max: Math.max(...values), mean: sum / values.length };
  };

  return (
    <div className="heading">
      <Text>Edit</Text>
      {children}
    </div>
  );
});
