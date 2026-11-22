import { type FormEvent, useState } from 'react';
import { Pagination } from '../../../ui/Pagination/Pagination';
import { Select } from '../../../ui/Select/Select';
import { CategoryPicker } from '../forms/CategoryPicker';
import type { Category } from '../types';
import { CategorySortSelect } from './CategorySortSelect';
import { CategoryTooltip } from './CategoryTooltip';

type CategorySummaryProps = {
  item: Category;
  onSelect?: (id: string) => void;
  compact?: boolean;
};

export function CategorySummary({ item, onSelect, compact }: CategorySummaryProps) {
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(0);
  const [draft, setDraft] = useState('');
  const [expanded, setExpanded] = useState(false);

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

  const handleReset = () => {
    setQuery('');
    setPage(0);
  };

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    if (draft.trim().length === 0) {
      return;
    }
    setDraft('');
  };

  const formatCount = (count: number) => {
    if (count === 0) {
      return 'none';
    }
    return count > 999 ? Math.round(count / 100) / 10 + 'k' : String(count);
  };

  const handleCollapseAll = () => {
    setExpanded(false);
  };

  if (!item) {
    return null;
  }

  return (
    <article className="category-summary">
      <CategoryPicker />
      <CategoryTooltip label="Category tooltip" />
      <CategorySortSelect />
      <Pagination size="small" />
      <Select size="small" />
      <span className={'dot dot-' + pickColor('open')} />
      <button type="button" onClick={handleReset}>Reset</button>
      <button type="submit" onClick={handleSubmit}>Save</button>
      <span className="count">{formatCount(1250)}</span>
      <dl className="details">
        <dt>Approve 1</dt>
        <dd>refresh</dd>
        <dt>Assign 2</dt>
        <dd>refresh</dd>
        <dt>Refresh 3</dt>
        <dd>approve</dd>
        <dt>Edit 4</dt>
        <dd>cancel</dd>
        <dt>Filter 5</dt>
        <dd>print</dd>
      </dl>
    </article>
  );
}
