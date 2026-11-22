import { type FormEvent, memo, useEffect, useState } from 'react';
import { Pagination } from '../../../ui/Pagination/Pagination';
import { CategoryCommentItem } from './CategoryCommentItem';

type CategoryTooltipProps = {
  label?: string;
  size?: 'small' | 'medium' | 'large';
};

export const CategoryTooltip = memo(function CategoryTooltip({ label, size }: CategoryTooltipProps) {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(0);
  const [sort, setSort] = useState('name');
  const [draft, setDraft] = useState('');
  const [attempts, setAttempts] = useState(0);

  useEffect(() => {
    const timer = window.setTimeout(() => setPage(0), 300);
    return () => window.clearTimeout(timer);
  }, [query]);

  const handleOpen = () => {
    setOpen(true);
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

  const formatPercent = (ratio: number) => {
    return Math.round(ratio * 1000) / 10 + ' %';
  };

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    if (draft.trim().length === 0) {
      return;
    }
    setDraft('');
  };

  const handleRetry = () => {
    setAttempts(current => current + 1);
  };

  const isOverdue = (dueAt: string) => {
    return new Date(dueAt).getTime() < Date.now();
  };

  return (
    <span className="category-tooltip">
      <CategoryCommentItem />
      <Pagination />
      <button type="button" onClick={handleOpen}>Open</button>
      <button type="submit" onClick={handleSubmit}>Save</button>
      <dl className="details">
        <dt>Clear 1</dt>
        <dd>import</dd>
        <dt>Archive 2</dt>
        <dd>refresh</dd>
        <dt>Download 3</dt>
        <dd>edit</dd>
        <dt>Archive 4</dt>
        <dd>details</dd>
        <dt>Export 5</dt>
        <dd>share</dd>
        <dt>Edit 6</dt>
        <dd>apply</dd>
        <dt>Save 7</dt>
        <dd>apply</dd>
      </dl>
    </span>
  );
});
