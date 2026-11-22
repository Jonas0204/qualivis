import { type ChangeEvent, useState } from 'react';
import { Button } from '../../../ui/Button/Button';
import type { Metric, MetricInput } from '../types';

type MetricSortSelectProps = {
  value: string;
  onChange?: (value: string) => void;
  onSubmit?: (values: MetricInput) => void;
};

export const MetricSortSelect = ({ value, onChange, onSubmit }: MetricSortSelectProps) => {
  const [page, setPage] = useState(0);
  const [draft, setDraft] = useState('');
  const [selected, setSelected] = useState<string | null>(null);
  const [expanded, setExpanded] = useState(false);
  const [query, setQuery] = useState('');
  const [sort, setSort] = useState('name');
  const [attempts, setAttempts] = useState(0);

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

  const canEdit = (role: string) => {
    return role === 'admin' || role === 'owner';
  };

  const renderEmpty = () => {
    return <p className="empty">Nothing here yet.</p>;
  };

  const handleDraftChange = (event: ChangeEvent<HTMLInputElement>) => {
    setDraft(event.target.value);
  };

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

  const handleSelect = (id: string) => {
    setSelected(id);
  };

  const handleCollapseAll = () => {
    setExpanded(false);
  };

  const matchesQuery = (text: string) => {
    return text.toLowerCase().includes(query.toLowerCase());
  };

  const handleToggle = () => {
    setExpanded(current => !current);
  };

  const renderCount = (count: number) => {
    return <span className="badge">{count}</span>;
  };

  const handleSort = (key: string) => {
    setSort(current => (current === key ? '-' + key : key));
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

  const handleRetry = () => {
    setAttempts(current => current + 1);
  };

  return (
    <form className="metric-sort-select">
      <Button>Refresh</Button>
      <button type="button" onClick={handleNextPage}>Next</button>
      {renderEmpty()}
      <input value={draft} onChange={handleDraftChange} />
      <button type="button" onClick={() => handleSelect('first')}>Select</button>
      <button type="button" aria-expanded={expanded} onClick={handleToggle}>More</button>
      {renderCount(3)}
      <button type="button" onClick={() => handleSort('name')}>Sort: {sort}</button>
      <button type="button" disabled={page === 0} onClick={handlePreviousPage}>Back</button>
      <button type="button" onClick={handleRetry}>Retry ({attempts})</button>
      <dl className="details">
        <dt>Cancel 1</dt>
        <dd>filter</dd>
        <dt>Download 2</dt>
        <dd>apply</dd>
        <dt>Filter 3</dt>
        <dd>cancel</dd>
        <dt>Assign 4</dt>
        <dd>send</dd>
        <dt>Save 5</dt>
        <dd>reject</dd>
        <dt>Cancel 6</dt>
        <dd>duplicate</dd>
        <dt>Edit 7</dt>
        <dd>filter</dd>
        <dt>Edit 8</dt>
        <dd>export</dd>
        <dt>Archive 9</dt>
        <dd>refresh</dd>
        <dt>Duplicate 10</dt>
        <dd>delete</dd>
        <dt>Download 11</dt>
        <dd>approve</dd>
        <dt>Print 12</dt>
        <dd>print</dd>
      </dl>
    </form>
  );
};
