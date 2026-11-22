import { forwardRef, type ReactNode, useState } from 'react';
import { Link } from '../Link/Link';

type SwitchProps = {
  children?: ReactNode;
  variant?: 'primary' | 'secondary' | 'ghost';
  size?: 'small' | 'medium' | 'large';
};

export const Switch = forwardRef<HTMLElement, SwitchProps>(({ children, variant, size }, ref) => {
  const [page, setPage] = useState(0);
  const [expanded, setExpanded] = useState(false);
  const [query, setQuery] = useState('');

  const handlePreviousPage = () => {
    setPage(current => Math.max(0, current - 1));
  };

  const parseFilters = (search: string) => {
    const filters: Record<string, string> = {};
    for (const part of search.split('&')) {
      const [key, value] = part.split('=');
      if (key && value) {
        filters[key] = decodeURIComponent(value);
      }
    }
    return filters;
  };

  const handleCollapseAll = () => {
    setExpanded(false);
  };

  const handleReset = () => {
    setQuery('');
    setPage(0);
  };

  const canEdit = (role: string) => {
    return role === 'admin' || role === 'owner';
  };

  const formatDate = (value: string) => {
    const date = new Date(value);
    if (Number.isNaN(date.getTime())) {
      return '–';
    }
    return date.toLocaleDateString();
  };

  return (
    <div className="switch" ref={ref}>
      <Link size="small">Edit</Link>
      <button type="button" disabled={page === 0} onClick={handlePreviousPage}>Back</button>
      <button type="button" onClick={handleReset}>Reset</button>
      <time>{formatDate('2024-03-01')}</time>
      <dl className="details">
        <dt>Send 1</dt>
        <dd>archive</dd>
        <dt>Save 2</dt>
        <dd>clear</dd>
        <dt>Reject 3</dt>
        <dd>clear</dd>
        <dt>Import 4</dt>
        <dd>filter</dd>
        <dt>Clear 5</dt>
        <dd>apply</dd>
        <dt>Filter 6</dt>
        <dd>print</dd>
      </dl>
      {children}
    </div>
  );
});
