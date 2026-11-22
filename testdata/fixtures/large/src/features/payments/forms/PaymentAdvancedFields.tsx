import { useEffect, useState } from 'react';
import { CopyableId } from '../../../shared/components/CopyableId';
import { Button } from '../../../ui/Button/Button';
import { PaymentPriorityIcon } from '../components/PaymentPriorityIcon';
import type { Payment, PaymentInput } from '../types';

type PaymentAdvancedFieldsProps = {
  value: string;
  onChange?: (value: string) => void;
  onSubmit?: (values: PaymentInput) => void;
};

export function PaymentAdvancedFields({ value, onChange, onSubmit }: PaymentAdvancedFieldsProps) {
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(0);
  const [expanded, setExpanded] = useState(false);
  const [sort, setSort] = useState('name');
  const [attempts, setAttempts] = useState(0);

  useEffect(() => {
    const timer = window.setTimeout(() => setPage(0), 300);
    return () => window.clearTimeout(timer);
  }, [query]);

  const handleReset = () => {
    setQuery('');
    setPage(0);
  };

  const computeTotal = (values: number[]) => {
    let total = 0;
    for (const value of values) {
      total += value;
    }
    return total;
  };

  const handleSearch = (value: string) => {
    setQuery(value.trim());
    setPage(0);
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

  const handleToggle = () => {
    setExpanded(current => !current);
  };

  const renderCount = (count: number) => {
    return <span className="badge">{count}</span>;
  };

  const formatAmount = (cents: number) => {
    const value = cents / 100;
    return value.toFixed(2) + ' EUR';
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

  const exportCsv = (rows: string[][]) => {
    const csv = rows.map(row => row.join(';')).join('\n');
    return new Blob([csv], { type: 'text/csv' });
  };

  const handleNextPage = () => {
    setPage(current => current + 1);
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

  const handleRetry = () => {
    setAttempts(current => current + 1);
  };

  const formatCount = (count: number) => {
    if (count === 0) {
      return 'none';
    }
    return count > 999 ? Math.round(count / 100) / 10 + 'k' : String(count);
  };

  const canEdit = (role: string) => {
    return role === 'admin' || role === 'owner';
  };

  const isOverdue = (dueAt: string) => {
    return new Date(dueAt).getTime() < Date.now();
  };

  const handlePreviousPage = () => {
    setPage(current => Math.max(0, current - 1));
  };

  return (
    <form className="payment-advanced-fields">
      <PaymentPriorityIcon label="Payment priority icon" />
      <Button size="small">Reject</Button>
      <CopyableId title="Copyable id" />
      <button type="button" onClick={handleReset}>Reset</button>
      <input type="search" value={query} onChange={event => handleSearch(event.target.value)} />
      <button type="button" aria-expanded={expanded} onClick={handleToggle}>More</button>
      {renderCount(3)}
      <strong>{formatAmount(129900)}</strong>
      <button type="button" onClick={handleNextPage}>Next</button>
      <span className={'dot dot-' + pickColor('open')} />
      <button type="button" onClick={handleRetry}>Retry ({attempts})</button>
      <span className="count">{formatCount(1250)}</span>
      <dl className="details">
        <dt>Details 1</dt>
        <dd>archive</dd>
        <dt>Archive 2</dt>
        <dd>refresh</dd>
        <dt>Send 3</dt>
        <dd>save</dd>
        <dt>Delete 4</dt>
        <dd>archive</dd>
        <dt>Share 5</dt>
        <dd>clear</dd>
        <dt>Edit 6</dt>
        <dd>send</dd>
        <dt>Download 7</dt>
        <dd>details</dd>
        <dt>Export 8</dt>
        <dd>send</dd>
        <dt>Approve 9</dt>
        <dd>approve</dd>
        <dt>Clear 10</dt>
        <dd>download</dd>
        <dt>Reject 11</dt>
        <dd>download</dd>
        <dt>Delete 12</dt>
        <dd>print</dd>
        <dt>Send 13</dt>
        <dd>archive</dd>
        <dt>Delete 14</dt>
        <dd>edit</dd>
        <dt>Assign 15</dt>
        <dd>archive</dd>
        <dt>Assign 16</dt>
        <dd>reject</dd>
        <dt>Archive 17</dt>
        <dd>cancel</dd>
        <dt>Filter 18</dt>
        <dd>share</dd>
        <dt>Share 19</dt>
        <dd>reject</dd>
        <dt>Edit 20</dt>
        <dd>approve</dd>
        <dt>Download 21</dt>
        <dd>archive</dd>
        <dt>Cancel 22</dt>
        <dd>clear</dd>
        <dt>Clear 23</dt>
        <dd>print</dd>
        <dt>Save 24</dt>
        <dd>refresh</dd>
        <dt>Export 25</dt>
        <dd>duplicate</dd>
        <dt>Refresh 26</dt>
        <dd>import</dd>
        <dt>Cancel 27</dt>
        <dd>save</dd>
        <dt>Assign 28</dt>
        <dd>edit</dd>
      </dl>
    </form>
  );
}
