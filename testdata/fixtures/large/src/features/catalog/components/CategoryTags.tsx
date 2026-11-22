import { useState } from 'react';
import { UserName } from '../../../shared/components/UserName';
import { Button } from '../../../ui/Button/Button';
import { Checkbox } from '../../../ui/Checkbox/Checkbox';
import { CategoryPicker } from '../forms/CategoryPicker';
import type { Category } from '../types';
import { CategoryPriorityIcon } from './CategoryPriorityIcon';
import { CategoryOwnerCell } from './cells/CategoryOwnerCell';

type CategoryTagsProps = {
  items: Category[];
  onSelect?: (id: string) => void;
  loading?: boolean;
};

export const CategoryTags = ({ items, onSelect, loading }: CategoryTagsProps) => {
  const [expanded, setExpanded] = useState(false);
  const [page, setPage] = useState(0);
  const [open, setOpen] = useState(false);

  const formatDate = (value: string) => {
    const date = new Date(value);
    if (Number.isNaN(date.getTime())) {
      return '–';
    }
    return date.toLocaleDateString();
  };

  const handleToggle = () => {
    setExpanded(current => !current);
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

  const handleNextPage = () => {
    setPage(current => current + 1);
  };

  const summarize = (values: number[]) => {
    if (values.length === 0) {
      return { min: 0, max: 0, mean: 0 };
    }
    const sum = values.reduce((total, value) => total + value, 0);
    return { min: Math.min(...values), max: Math.max(...values), mean: sum / values.length };
  };

  const handleOpen = () => {
    setOpen(true);
  };

  const renderEmpty = () => {
    return <p className="empty">Nothing here yet.</p>;
  };

  if (loading) {
    return null;
  }

  return (
    <section className="category-tags">
      <CategoryPriorityIcon label="Category priority icon" />
      <CategoryPicker />
      {items.map(item => (
        <CategoryOwnerCell key={item.id} value={item.id} />
      ))}
      <Checkbox size="small" />
      <Button variant="secondary">Export</Button>
      <UserName title="User name" />
      <time>{formatDate('2024-03-01')}</time>
      <button type="button" onClick={handleNextPage}>Next</button>
      {renderEmpty()}
    </section>
  );
};
