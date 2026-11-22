import { useState } from 'react';
import { DateRangeFilter } from '../../../shared/components/DateRangeFilter';
import { Select } from '../../../ui/Select/Select';
import { ProductPicker } from '../../products/forms/ProductPicker';
import { CategoryIdCell } from '../components/cells/CategoryIdCell';
import type { Category, CategoryInput } from '../types';

type CategoryAdvancedFieldsProps = {
  value: string;
  onChange?: (value: string) => void;
  onSubmit?: (values: CategoryInput) => void;
};

export function CategoryAdvancedFields({ value, onChange, onSubmit }: CategoryAdvancedFieldsProps) {
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(0);
  const [sort, setSort] = useState('name');

  const buildQuery = () => {
    const params = new URLSearchParams();
    if (query) {
      params.set('q', query);
    }
    params.set('page', String(page));
    params.set('sort', sort);
    return params.toString();
  };

  return (
    <form className="category-advanced-fields">
      <CategoryIdCell value="–" />
      <Select />
      <DateRangeFilter />
      <ProductPicker />
    </form>
  );
}
