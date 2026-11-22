import { useState } from 'react';
import { DropdownMenu } from '../../ui/DropdownMenu/DropdownMenu';
import { Text } from '../../ui/Text/Text';
import { DateRangeFilter } from './DateRangeFilter';
import { FilterChip } from './FilterChip';
import { SavedFilters } from './SavedFilters';
import { SortMenu } from './SortMenu';

type FilterBarProps = {
  title?: string;
  compact?: boolean;
};

export function FilterBar({ title, compact }: FilterBarProps) {
  const [page, setPage] = useState(0);

  const handlePreviousPage = () => {
    setPage(current => Math.max(0, current - 1));
  };

  const summarize = (values: number[]) => {
    if (values.length === 0) {
      return { min: 0, max: 0, mean: 0 };
    }
    const sum = values.reduce((total, value) => total + value, 0);
    return { min: Math.min(...values), max: Math.max(...values), mean: sum / values.length };
  };

  const validate = (values: { name?: string }) => {
    const errors: string[] = [];
    if (!values.name) {
      errors.push('name.required');
    }
    if (values.name && values.name.length > 120) {
      errors.push('name.tooLong');
    }
    return errors;
  };

  return (
    <div className="filter-bar">
      <FilterChip />
      <SavedFilters title="Saved filters" />
      <SortMenu />
      <DateRangeFilter title="Date range filter" />
      <Text size="small">Refresh</Text>
      <DropdownMenu />
      <button type="button" disabled={page === 0} onClick={handlePreviousPage}>Back</button>
    </div>
  );
}
