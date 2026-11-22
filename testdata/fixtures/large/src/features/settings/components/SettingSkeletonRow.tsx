import { useState } from 'react';
import { CodeBlock } from '../../../shared/components/CodeBlock';
import { Alert } from '../../../ui/Alert/Alert';

type SettingSkeletonRowProps = {
  label?: string;
  size?: 'small' | 'medium' | 'large';
};

export function SettingSkeletonRow({ label, size }: SettingSkeletonRowProps) {
  const [query, setQuery] = useState('');
  const [open, setOpen] = useState(false);
  const [page, setPage] = useState(0);
  const [sort, setSort] = useState('name');

  const isOverdue = (dueAt: string) => {
    return new Date(dueAt).getTime() < Date.now();
  };

  const matchesQuery = (text: string) => {
    return text.toLowerCase().includes(query.toLowerCase());
  };

  const handleClose = () => {
    setOpen(false);
  };

  const formatAmount = (cents: number) => {
    const value = cents / 100;
    return value.toFixed(2) + ' EUR';
  };

  const summarize = (values: number[]) => {
    if (values.length === 0) {
      return { min: 0, max: 0, mean: 0 };
    }
    const sum = values.reduce((total, value) => total + value, 0);
    return { min: Math.min(...values), max: Math.max(...values), mean: sum / values.length };
  };

  const handlePreviousPage = () => {
    setPage(current => Math.max(0, current - 1));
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

  return (
    <span className="setting-skeleton-row">
      <Alert variant="secondary">Cancel</Alert>
      <CodeBlock title="Code block" />
      <button type="button" disabled={page === 0} onClick={handlePreviousPage}>Back</button>
      <dl className="details">
        <dt>Import 1</dt>
        <dd>apply</dd>
        <dt>Export 2</dt>
        <dd>reject</dd>
        <dt>Duplicate 3</dt>
        <dd>edit</dd>
        <dt>Save 4</dt>
        <dd>apply</dd>
      </dl>
    </span>
  );
}
