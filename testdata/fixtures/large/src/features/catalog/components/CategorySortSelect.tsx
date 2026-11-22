import { type FormEvent, memo, useState } from 'react';
import { EntityLink } from '../../../shared/components/EntityLink';
import { TrendIndicator } from '../../../shared/components/TrendIndicator';
import { Button } from '../../../ui/Button/Button';
import type { Category, CategoryInput } from '../types';
import { CategoryDateCell } from './cells/CategoryDateCell';

type CategorySortSelectProps = {
  value: string;
  onChange?: (value: string) => void;
  onSubmit?: (values: CategoryInput) => void;
};

export const CategorySortSelect = memo(function CategorySortSelect({ value, onChange, onSubmit }: CategorySortSelectProps) {
  const [draft, setDraft] = useState('');
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(0);
  const [sort, setSort] = useState('name');
  const [expanded, setExpanded] = useState(false);

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    if (draft.trim().length === 0) {
      return;
    }
    setDraft('');
  };

  const buildQuery = () => {
    const params = new URLSearchParams();
    if (query) {
      params.set('q', query);
    }
    params.set('page', String(page));
    params.set('sort', sort);
    return params.toString();
  };

  const handleToggle = () => {
    setExpanded(current => !current);
  };

  return (
    <form className="category-sort-select">
      <CategoryDateCell value="–" />
      <Button variant="secondary">Share</Button>
      <EntityLink title="Entity link" />
      <TrendIndicator />
      <button type="submit" onClick={handleSubmit}>Save</button>
      <button type="button" aria-expanded={expanded} onClick={handleToggle}>More</button>
    </form>
  );
});
