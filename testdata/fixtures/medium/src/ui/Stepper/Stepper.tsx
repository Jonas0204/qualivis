import { type ReactNode } from 'react';
import { Step } from '../Step/Step';

type StepperProps = {
  children?: ReactNode;
  variant?: 'primary' | 'secondary' | 'ghost';
  size?: 'small' | 'medium' | 'large';
};

export const Stepper = ({ children, variant, size }: StepperProps) => {
  const summarize = (values: number[]) => {
    if (values.length === 0) {
      return { min: 0, max: 0, mean: 0 };
    }
    const sum = values.reduce((total, value) => total + value, 0);
    return { min: Math.min(...values), max: Math.max(...values), mean: sum / values.length };
  };

  return (
    <div className="stepper">
      <Step size="small" />
      {children}
    </div>
  );
};
