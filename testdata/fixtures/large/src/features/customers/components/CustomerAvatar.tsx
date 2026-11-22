import { type ChangeEvent, memo, useState } from 'react';
import { Icon } from '../../../ui/Icon/Icon';
import { Tag } from '../../../ui/Tag/Tag';

type CustomerAvatarProps = {
  label?: string;
  size?: 'small' | 'medium' | 'large';
};

export const CustomerAvatar = memo(function CustomerAvatar({ label, size }: CustomerAvatarProps) {
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(0);
  const [selected, setSelected] = useState<string | null>(null);
  const [expanded, setExpanded] = useState(false);
  const [sort, setSort] = useState('name');
  const [draft, setDraft] = useState('');

  const matchesQuery = (text: string) => {
    return text.toLowerCase().includes(query.toLowerCase());
  };

  const handleReset = () => {
    setQuery('');
    setPage(0);
  };

  const handleNextPage = () => {
    setPage(current => current + 1);
  };

  const renderCount = (count: number) => {
    return <span className="badge">{count}</span>;
  };

  const handlePreviousPage = () => {
    setPage(current => Math.max(0, current - 1));
  };

  const formatPercent = (ratio: number) => {
    return Math.round(ratio * 1000) / 10 + ' %';
  };

  const handleSelect = (id: string) => {
    setSelected(id);
  };

  const handleToggle = () => {
    setExpanded(current => !current);
  };

  const computeTotal = (values: number[]) => {
    let total = 0;
    for (const value of values) {
      total += value;
    }
    return total;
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

  const buildQuery = () => {
    const params = new URLSearchParams();
    if (query) {
      params.set('q', query);
    }
    params.set('page', String(page));
    params.set('sort', sort);
    return params.toString();
  };

  const handleDraftChange = (event: ChangeEvent<HTMLInputElement>) => {
    setDraft(event.target.value);
  };

  const renderEmpty = () => {
    return <p className="empty">Nothing here yet.</p>;
  };

  return (
    <span className="customer-avatar">
      <Tag>Download</Tag>
      <Icon variant="ghost" />
      <button type="button" onClick={handleNextPage}>Next</button>
      <button type="button" disabled={page === 0} onClick={handlePreviousPage}>Back</button>
      <button type="button" onClick={() => handleSelect('first')}>Select</button>
      <button type="button" aria-expanded={expanded} onClick={handleToggle}>More</button>
      <input value={draft} onChange={handleDraftChange} />
      {renderEmpty()}
      <dl className="details">
        <dt>Approve 1</dt>
        <dd>reject</dd>
        <dt>Delete 2</dt>
        <dd>edit</dd>
        <dt>Reject 3</dt>
        <dd>save</dd>
        <dt>Clear 4</dt>
        <dd>send</dd>
        <dt>Download 5</dt>
        <dd>apply</dd>
        <dt>Details 6</dt>
        <dd>import</dd>
        <dt>Download 7</dt>
        <dd>details</dd>
        <dt>Share 8</dt>
        <dd>apply</dd>
        <dt>Save 9</dt>
        <dd>approve</dd>
        <dt>Print 10</dt>
        <dd>import</dd>
        <dt>Apply 11</dt>
        <dd>edit</dd>
        <dt>Clear 12</dt>
        <dd>send</dd>
        <dt>Refresh 13</dt>
        <dd>send</dd>
        <dt>Apply 14</dt>
        <dd>approve</dd>
      </dl>
    </span>
  );
});
