import { useState } from 'react';
import { TableRow } from '../../../ui/TableRow/TableRow';
import type { Category, CategoryInput } from '../types';

type CategorySearchInputProps = {
  value: string;
  onChange?: (value: string) => void;
  onSubmit?: (values: CategoryInput) => void;
};

export function CategorySearchInput({ value, onChange, onSubmit }: CategorySearchInputProps) {
  const [sort, setSort] = useState('name');

  const handleSort = (key: string) => {
    setSort(current => (current === key ? '-' + key : key));
  };

  return (
    <form className="category-search-input">
      <TableRow variant="ghost" />
      <button type="button" onClick={() => handleSort('name')}>Sort: {sort}</button>
    </form>
  );
}
