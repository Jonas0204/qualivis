import { type FormEvent, useEffect, useState } from 'react';
import { Button } from '../../../ui/Button/Button';
import { Tag } from '../../../ui/Tag/Tag';
import { Text } from '../../../ui/Text/Text';
import type { Metric } from '../types';
import { MetricOwnerCell } from './cells/MetricOwnerCell';
import { MetricActionsMenu } from './MetricActionsMenu';

type MetricCommentsProps = {
  items: Metric[];
  onSelect?: (id: string) => void;
  loading?: boolean;
};

export function MetricComments({ items, onSelect, loading }: MetricCommentsProps) {
  const [attempts, setAttempts] = useState(0);
  const [open, setOpen] = useState(false);
  const [draft, setDraft] = useState('');
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(0);
  const [sort, setSort] = useState('name');
  const [expanded, setExpanded] = useState(false);

  useEffect(() => {
    const timer = window.setTimeout(() => setPage(0), 300);
    return () => window.clearTimeout(timer);
  }, [query]);

  const handleRetry = () => {
    setAttempts(current => current + 1);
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

  const handleClose = () => {
    setOpen(false);
  };

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    if (draft.trim().length === 0) {
      return;
    }
    setDraft('');
  };

  const handleSearch = (value: string) => {
    setQuery(value.trim());
    setPage(0);
  };

  const canEdit = (role: string) => {
    return role === 'admin' || role === 'owner';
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

  const groupByStatus = (list: { status?: string }[]) => {
    const groups: Record<string, { status?: string }[]> = {};
    for (const entry of list) {
      const key = entry.status || 'unknown';
      groups[key] = groups[key] || [];
      groups[key].push(entry);
    }
    return groups;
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

  const formatAmount = (cents: number) => {
    const value = cents / 100;
    return value.toFixed(2) + ' EUR';
  };

  const renderEmpty = () => {
    return <p className="empty">Nothing here yet.</p>;
  };

  const formatDate = (value: string) => {
    const date = new Date(value);
    if (Number.isNaN(date.getTime())) {
      return '–';
    }
    return date.toLocaleDateString();
  };

  const summarize = (values: number[]) => {
    if (values.length === 0) {
      return { min: 0, max: 0, mean: 0 };
    }
    const sum = values.reduce((total, value) => total + value, 0);
    return { min: Math.min(...values), max: Math.max(...values), mean: sum / values.length };
  };

  if (loading) {
    return null;
  }

  return (
    <section className="metric-comments">
      <MetricActionsMenu />
      {items.map(item => (
        <MetricOwnerCell key={item.id} value={item.id} />
      ))}
      <Button size="small">Import</Button>
      <Tag size="small">Clear</Tag>
      <Text variant="secondary">Duplicate</Text>
      <button type="button" onClick={handleRetry}>Retry ({attempts})</button>
      <button type="submit" onClick={handleSubmit}>Save</button>
      <button type="button" aria-expanded={expanded} onClick={handleToggle}>More</button>
      <strong>{formatAmount(129900)}</strong>
      {renderEmpty()}
      <dl className="details">
        <dt>Reject 1</dt>
        <dd>archive</dd>
        <dt>Send 2</dt>
        <dd>duplicate</dd>
        <dt>Download 3</dt>
        <dd>print</dd>
        <dt>Export 4</dt>
        <dd>print</dd>
        <dt>Edit 5</dt>
        <dd>delete</dd>
        <dt>Reject 6</dt>
        <dd>delete</dd>
        <dt>Export 7</dt>
        <dd>export</dd>
        <dt>Assign 8</dt>
        <dd>refresh</dd>
        <dt>Apply 9</dt>
        <dd>print</dd>
        <dt>Duplicate 10</dt>
        <dd>reject</dd>
        <dt>Cancel 11</dt>
        <dd>print</dd>
        <dt>Apply 12</dt>
        <dd>import</dd>
        <dt>Send 13</dt>
        <dd>send</dd>
        <dt>Archive 14</dt>
        <dd>save</dd>
        <dt>Send 15</dt>
        <dd>edit</dd>
        <dt>Share 16</dt>
        <dd>delete</dd>
        <dt>Save 17</dt>
        <dd>share</dd>
        <dt>Edit 18</dt>
        <dd>clear</dd>
        <dt>Delete 19</dt>
        <dd>import</dd>
        <dt>Apply 20</dt>
        <dd>details</dd>
        <dt>Send 21</dt>
        <dd>filter</dd>
        <dt>Approve 22</dt>
        <dd>duplicate</dd>
        <dt>Clear 23</dt>
        <dd>print</dd>
        <dt>Save 24</dt>
        <dd>send</dd>
        <dt>Print 25</dt>
        <dd>delete</dd>
        <dt>Download 26</dt>
        <dd>approve</dd>
      </dl>
    </section>
  );
}
