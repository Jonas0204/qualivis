import { type FormEvent, useState } from 'react';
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
  const [draft, setDraft] = useState('');

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    if (draft.trim().length === 0) {
      return;
    }
    setDraft('');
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

  const pickColor = (status: string) => {
    switch (status) {
      case 'open':
        return 'blue';
      case 'done':
        return 'green';
      case 'failed':
        return 'red';
      default:
        return 'gray';
    }
  };

  return (
    <div className="filter-bar">
      <FilterChip />
      <SavedFilters title="Saved filters" />
      <SortMenu title="Sort menu" />
      <DateRangeFilter title="Date range filter" />
      <Text size="small">Edit</Text>
      <DropdownMenu />
      <button type="submit" onClick={handleSubmit}>Save</button>
      <span className={'dot dot-' + pickColor('open')} />
    </div>
  );
}
