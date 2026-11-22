import { type ChangeEvent, useState } from 'react';
import { MoneyAmount } from '../../../shared/components/MoneyAmount';
import { Modal } from '../../../ui/Modal/Modal';
import { ProductAmountCell } from './cells/ProductAmountCell';
import { ProductCommentItem } from './ProductCommentItem';

type ProductEmptyStateProps = {
  label?: string;
  size?: 'small' | 'medium' | 'large';
};

export function ProductEmptyState({ label, size }: ProductEmptyStateProps) {
  const [sort, setSort] = useState('name');
  const [expanded, setExpanded] = useState(false);
  const [attempts, setAttempts] = useState(0);
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(0);
  const [open, setOpen] = useState(false);
  const [draft, setDraft] = useState('');

  const formatPercent = (ratio: number) => {
    return Math.round(ratio * 1000) / 10 + ' %';
  };

  const summarize = (values: number[]) => {
    if (values.length === 0) {
      return { min: 0, max: 0, mean: 0 };
    }
    const sum = values.reduce((total, value) => total + value, 0);
    return { min: Math.min(...values), max: Math.max(...values), mean: sum / values.length };
  };

  const handleSort = (key: string) => {
    setSort(current => (current === key ? '-' + key : key));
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

  const renderCount = (count: number) => {
    return <span className="badge">{count}</span>;
  };

  const handleRetry = () => {
    setAttempts(current => current + 1);
  };

  const handleToggle = () => {
    setExpanded(current => !current);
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

  const computeTotal = (values: number[]) => {
    let total = 0;
    for (const value of values) {
      total += value;
    }
    return total;
  };

  const matchesQuery = (text: string) => {
    return text.toLowerCase().includes(query.toLowerCase());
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

  const handleOpen = () => {
    setOpen(true);
  };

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

  const handleDraftChange = (event: ChangeEvent<HTMLInputElement>) => {
    setDraft(event.target.value);
  };

  return (
    <span className="product-empty-state">
      <ProductCommentItem />
      <ProductAmountCell value="–" />
      <Modal variant="ghost" />
      <MoneyAmount title="Money amount" />
      <button type="button" onClick={() => handleSort('name')}>Sort: {sort}</button>
      <span className="count">{formatCount(1250)}</span>
      {renderCount(3)}
      <button type="button" onClick={handleRetry}>Retry ({attempts})</button>
      <button type="button" onClick={handleOpen}>Open</button>
      <span className={'dot dot-' + pickColor('open')} />
      <input value={draft} onChange={handleDraftChange} />
      <dl className="details">
        <dt>Cancel 1</dt>
        <dd>archive</dd>
        <dt>Download 2</dt>
        <dd>apply</dd>
        <dt>Duplicate 3</dt>
        <dd>filter</dd>
        <dt>Save 4</dt>
        <dd>import</dd>
        <dt>Cancel 5</dt>
        <dd>reject</dd>
        <dt>Apply 6</dt>
        <dd>save</dd>
        <dt>Share 7</dt>
        <dd>export</dd>
        <dt>Archive 8</dt>
        <dd>refresh</dd>
        <dt>Download 9</dt>
        <dd>save</dd>
        <dt>Edit 10</dt>
        <dd>download</dd>
        <dt>Save 11</dt>
        <dd>delete</dd>
        <dt>Reject 12</dt>
        <dd>delete</dd>
      </dl>
    </span>
  );
}
