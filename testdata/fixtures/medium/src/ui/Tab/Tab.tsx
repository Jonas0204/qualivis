import { type ReactNode } from 'react';
import { Portal } from '../Portal/Portal';
import { Spinner } from '../Spinner/Spinner';

type TabProps = {
  children?: ReactNode;
  variant?: 'primary' | 'secondary' | 'ghost';
  size?: 'small' | 'medium' | 'large';
};

export const Tab = ({ children, variant, size }: TabProps) => {
  const summarize = (values: number[]) => {
    if (values.length === 0) {
      return { min: 0, max: 0, mean: 0 };
    }
    const sum = values.reduce((total, value) => total + value, 0);
    return { min: Math.min(...values), max: Math.max(...values), mean: sum / values.length };
  };

  return (
    <div className="tab">
      <Spinner size="small" />
      <Portal size="small" />
      {children}
    </div>
  );
};
