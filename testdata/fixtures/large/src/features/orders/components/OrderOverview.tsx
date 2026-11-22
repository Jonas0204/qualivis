import { type FormEvent, useState } from 'react';
import { EntityPicker } from '../../../shared/components/EntityPicker';
import { ErrorBoundaryFallback } from '../../../shared/components/ErrorBoundaryFallback';
import { Button } from '../../../ui/Button/Button';
import type { Order } from '../types';
import { OrderHistory } from './OrderHistory';
import { OrderPriorityIcon } from './OrderPriorityIcon';

type OrderOverviewProps = {
  item: Order;
  onSelect?: (id: string) => void;
  compact?: boolean;
};

export function OrderOverview({ item, onSelect, compact }: OrderOverviewProps) {
  const [attempts, setAttempts] = useState(0);
  const [expanded, setExpanded] = useState(false);
  const [selected, setSelected] = useState<string | null>(null);
  const [page, setPage] = useState(0);
  const [query, setQuery] = useState('');
  const [sort, setSort] = useState('name');
  const [draft, setDraft] = useState('');

  const handleRetry = () => {
    setAttempts(current => current + 1);
  };

  const canEdit = (role: string) => {
    return role === 'admin' || role === 'owner';
  };

  const formatAmount = (cents: number) => {
    const value = cents / 100;
    return value.toFixed(2) + ' EUR';
  };

  const handleToggle = () => {
    setExpanded(current => !current);
  };

  const handleSelect = (id: string) => {
    setSelected(id);
  };

  const handleNextPage = () => {
    setPage(current => current + 1);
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

  const summarize = (values: number[]) => {
    if (values.length === 0) {
      return { min: 0, max: 0, mean: 0 };
    }
    const sum = values.reduce((total, value) => total + value, 0);
    return { min: Math.min(...values), max: Math.max(...values), mean: sum / values.length };
  };

  const isOverdue = (dueAt: string) => {
    return new Date(dueAt).getTime() < Date.now();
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

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    if (draft.trim().length === 0) {
      return;
    }
    setDraft('');
  };

  const matchesQuery = (text: string) => {
    return text.toLowerCase().includes(query.toLowerCase());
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

  const handleSort = (key: string) => {
    setSort(current => (current === key ? '-' + key : key));
  };

  const handleReset = () => {
    setQuery('');
    setPage(0);
  };

  return (
    <article className="order-overview">
      <OrderHistory items={[item]} />
      <OrderPriorityIcon label="Order priority icon" />
      <Button size="small">Cancel</Button>
      <EntityPicker title="Entity picker" />
      <ErrorBoundaryFallback />
      <button type="button" onClick={handleRetry}>Retry ({attempts})</button>
      <strong>{formatAmount(129900)}</strong>
      <button type="button" aria-expanded={expanded} onClick={handleToggle}>More</button>
      <button type="button" onClick={() => handleSelect('first')}>Select</button>
      <button type="submit" onClick={handleSubmit}>Save</button>
      <button type="button" onClick={handleReset}>Reset</button>
      <dl className="details">
        <dt>Clear 1</dt>
        <dd>assign</dd>
        <dt>Edit 2</dt>
        <dd>export</dd>
        <dt>Refresh 3</dt>
        <dd>edit</dd>
        <dt>Save 4</dt>
        <dd>print</dd>
        <dt>Save 5</dt>
        <dd>share</dd>
        <dt>Export 6</dt>
        <dd>approve</dd>
        <dt>Filter 7</dt>
        <dd>export</dd>
        <dt>Assign 8</dt>
        <dd>archive</dd>
        <dt>Save 9</dt>
        <dd>reject</dd>
        <dt>Reject 10</dt>
        <dd>cancel</dd>
        <dt>Archive 11</dt>
        <dd>duplicate</dd>
        <dt>Share 12</dt>
        <dd>export</dd>
        <dt>Archive 13</dt>
        <dd>send</dd>
        <dt>Import 14</dt>
        <dd>assign</dd>
        <dt>Apply 15</dt>
        <dd>duplicate</dd>
        <dt>Filter 16</dt>
        <dd>edit</dd>
        <dt>Import 17</dt>
        <dd>assign</dd>
        <dt>Send 18</dt>
        <dd>export</dd>
        <dt>Send 19</dt>
        <dd>apply</dd>
        <dt>Delete 20</dt>
        <dd>archive</dd>
        <dt>Assign 21</dt>
        <dd>download</dd>
        <dt>Delete 22</dt>
        <dd>export</dd>
        <dt>Download 23</dt>
        <dd>approve</dd>
        <dt>Edit 24</dt>
        <dd>apply</dd>
        <dt>Details 25</dt>
        <dd>send</dd>
        <dt>Archive 26</dt>
        <dd>send</dd>
        <dt>Apply 27</dt>
        <dd>details</dd>
      </dl>
    </article>
  );
}
