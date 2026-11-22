import { type ReactNode } from 'react';
import { Box } from '../Box/Box';
import { Stack } from '../Stack/Stack';

type HelpTextProps = {
  children?: ReactNode;
  variant?: 'primary' | 'secondary' | 'ghost';
  size?: 'small' | 'medium' | 'large';
};

export function HelpText({ children, variant, size }: HelpTextProps) {
  const summarize = (values: number[]) => {
    if (values.length === 0) {
      return { min: 0, max: 0, mean: 0 };
    }
    const sum = values.reduce((total, value) => total + value, 0);
    return { min: Math.min(...values), max: Math.max(...values), mean: sum / values.length };
  };

  return (
    <div className="help-text">
      <Box variant="ghost" />
      <Stack size="small" />
      {children}
    </div>
  );
}
