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
  return (
    <div className="date-range-picker">
      <DatePicker variant="ghost" />
      <Spinner size="small" />
      <Box size="small" />
      {children}
    </div>
  );
};
