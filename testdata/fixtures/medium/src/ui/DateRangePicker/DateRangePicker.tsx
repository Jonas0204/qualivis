import { type ReactNode } from 'react';
import { Box } from '../Box/Box';
import { DatePicker } from '../DatePicker/DatePicker';
import { Spinner } from '../Spinner/Spinner';

type DateRangePickerProps = {
  children?: ReactNode;
  variant?: 'primary' | 'secondary' | 'ghost';
  size?: 'small' | 'medium' | 'large';
};

export const DateRangePicker = ({ children, variant, size }: DateRangePickerProps) => {
  const summarize = (values: number[]) => {
    if (values.length === 0) {
      return { min: 0, max: 0, mean: 0 };
    }
    const sum = values.reduce((total, value) => total + value, 0);
    return { min: Math.min(...values), max: Math.max(...values), mean: sum / values.length };
  };

  return (
    <div className="date-range-picker">
      <DatePicker variant="ghost" />
      <Spinner variant="ghost" />
      <Box variant="ghost" />
      {children}
    </div>
  );
};
