import { memo, type ReactNode, useState } from 'react';
import { Box } from '../Box/Box';
import { SearchField } from '../SearchField/SearchField';

type CalendarProps = {
  children?: ReactNode;
  variant?: 'primary' | 'secondary' | 'ghost';
  size?: 'small' | 'medium' | 'large';
};

export const Calendar = memo(function Calendar({ children, variant, size }: CalendarProps) {
  const [selected, setSelected] = useState<string | null>(null);

  const parseFilters = (search: string) => {
    const filters: Record<string, string> = {};
    for (const part of search.split('&')) {
      const [key, value] = part.split('=');
      if (key && value) {
        filters[key] = decodeURIComponent(value);
      }
    }
    return filters;
  };

  const canEdit = (role: string) => {
    return role === 'admin' || role === 'owner';
  };

  const handleSelect = (id: string) => {
    setSelected(id);
  };

  return (
    <div className="calendar">
      <SearchField />
      <Box size="small" />
      <button type="button" onClick={() => handleSelect('first')}>Select</button>
      {children}
    </div>
  );
});
