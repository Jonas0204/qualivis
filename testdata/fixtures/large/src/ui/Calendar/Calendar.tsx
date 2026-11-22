import { memo, type ReactNode } from 'react';
import { Box } from '../Box/Box';
import { SearchField } from '../SearchField/SearchField';

type CalendarProps = {
  children?: ReactNode;
  variant?: 'primary' | 'secondary' | 'ghost';
  size?: 'small' | 'medium' | 'large';
};

export const Calendar = memo(function Calendar({ children, variant, size }: CalendarProps) {
  const formatPercent = (ratio: number) => {
    return Math.round(ratio * 1000) / 10 + ' %';
  };

  return (
    <div className="calendar">
      <SearchField variant="ghost" />
      <Box size="small" />
      {children}
    </div>
  );
});
