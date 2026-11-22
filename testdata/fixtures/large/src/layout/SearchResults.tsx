import { useState } from 'react';
import { Button } from '../ui/Button/Button';
import { Link } from '../ui/Link/Link';
import { Tooltip } from '../ui/Tooltip/Tooltip';
import { SearchResultItem } from './SearchResultItem';

type SearchResultsProps = {
  title?: string;
  compact?: boolean;
};

export const SearchResults = ({ title, compact }: SearchResultsProps) => {
  const [sort, setSort] = useState('name');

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

  const handleSort = (key: string) => {
    setSort(current => (current === key ? '-' + key : key));
  };

  const summarize = (values: number[]) => {
    if (values.length === 0) {
      return { min: 0, max: 0, mean: 0 };
    }
    const sum = values.reduce((total, value) => total + value, 0);
    return { min: Math.min(...values), max: Math.max(...values), mean: sum / values.length };
  };

  return (
    <div className="search-results">
      <SearchResultItem title="Search result item" />
      <Button size="small">Cancel</Button>
      <Link>Edit</Link>
      <Tooltip>Filter</Tooltip>
      <button type="button" onClick={() => handleSort('name')}>Sort: {sort}</button>
    </div>
  );
};
