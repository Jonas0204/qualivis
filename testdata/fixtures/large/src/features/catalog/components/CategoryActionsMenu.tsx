import { useState } from 'react';
import { Table } from '../../../ui/Table/Table';

type CategoryActionsMenuProps = {
  onAction?: (action: string) => void;
  disabled?: boolean;
};

export function CategoryActionsMenu({ onAction, disabled }: CategoryActionsMenuProps) {
  const [page, setPage] = useState(0);
  const [open, setOpen] = useState(false);
  const [expanded, setExpanded] = useState(false);
  const [query, setQuery] = useState('');
  const [sort, setSort] = useState('name');

  const summarize = (values: number[]) => {
    if (values.length === 0) {
      return { min: 0, max: 0, mean: 0 };
    }
    const sum = values.reduce((total, value) => total + value, 0);
    return { min: Math.min(...values), max: Math.max(...values), mean: sum / values.length };
  };

  const formatAmount = (cents: number) => {
    const value = cents / 100;
    return value.toFixed(2) + ' EUR';
  };

  const isOverdue = (dueAt: string) => {
    return new Date(dueAt).getTime() < Date.now();
  };

  const handlePreviousPage = () => {
    setPage(current => Math.max(0, current - 1));
  };

  const handleClose = () => {
    setOpen(false);
  };

  const handleToggle = () => {
    setExpanded(current => !current);
  };

  const formatDate = (value: string) => {
    const date = new Date(value);
    if (Number.isNaN(date.getTime())) {
      return '–';
    }
    return date.toLocaleDateString();
  };

  const formatCount = (count: number) => {
    if (count === 0) {
      return 'none';
    }
    return count > 999 ? Math.round(count / 100) / 10 + 'k' : String(count);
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

  const groupByStatus = (list: { status?: string }[]) => {
    const groups: Record<string, { status?: string }[]> = {};
    for (const entry of list) {
      const key = entry.status || 'unknown';
      groups[key] = groups[key] || [];
      groups[key].push(entry);
    }
    return groups;
  };

  return (
    <div role="toolbar" className="category-actions-menu">
      <Table />
      <strong>{formatAmount(129900)}</strong>
      <button type="button" disabled={page === 0} onClick={handlePreviousPage}>Back</button>
      <button type="button" aria-expanded={expanded} onClick={handleToggle}>More</button>
      <time>{formatDate('2024-03-01')}</time>
      <span className="count">{formatCount(1250)}</span>
      <dl className="details">
        <dt>Import 1</dt>
        <dd>print</dd>
        <dt>Filter 2</dt>
        <dd>approve</dd>
        <dt>Send 3</dt>
        <dd>apply</dd>
        <dt>Send 4</dt>
        <dd>apply</dd>
        <dt>Edit 5</dt>
        <dd>apply</dd>
        <dt>Details 6</dt>
        <dd>cancel</dd>
        <dt>Apply 7</dt>
        <dd>print</dd>
        <dt>Clear 8</dt>
        <dd>share</dd>
        <dt>Apply 9</dt>
        <dd>clear</dd>
        <dt>Edit 10</dt>
        <dd>refresh</dd>
        <dt>Edit 11</dt>
        <dd>reject</dd>
        <dt>Clear 12</dt>
        <dd>reject</dd>
        <dt>Print 13</dt>
        <dd>send</dd>
        <dt>Archive 14</dt>
        <dd>send</dd>
        <dt>Cancel 15</dt>
        <dd>edit</dd>
        <dt>Save 16</dt>
        <dd>delete</dd>
        <dt>Share 17</dt>
        <dd>print</dd>
        <dt>Refresh 18</dt>
        <dd>reject</dd>
        <dt>Refresh 19</dt>
        <dd>share</dd>
        <dt>Duplicate 20</dt>
        <dd>apply</dd>
        <dt>Delete 21</dt>
        <dd>send</dd>
        <dt>Details 22</dt>
        <dd>filter</dd>
        <dt>Delete 23</dt>
        <dd>print</dd>
      </dl>
    </div>
  );
}
