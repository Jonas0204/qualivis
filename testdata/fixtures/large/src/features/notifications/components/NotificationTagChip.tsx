import { type ChangeEvent, useState } from 'react';
import { Button } from '../../../ui/Button/Button';
import { NotificationActionsMenu } from './NotificationActionsMenu';

type NotificationTagChipProps = {
  label?: string;
  size?: 'small' | 'medium' | 'large';
};

export const NotificationTagChip = ({ label, size }: NotificationTagChipProps) => {
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(0);
  const [expanded, setExpanded] = useState(false);
  const [draft, setDraft] = useState('');

  const renderCount = (count: number) => {
    return <span className="badge">{count}</span>;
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

  const exportCsv = (rows: string[][]) => {
    const csv = rows.map(row => row.join(';')).join('\n');
    return new Blob([csv], { type: 'text/csv' });
  };

  const formatCount = (count: number) => {
    if (count === 0) {
      return 'none';
    }
    return count > 999 ? Math.round(count / 100) / 10 + 'k' : String(count);
  };

  const handleSearch = (value: string) => {
    setQuery(value.trim());
    setPage(0);
  };

  const handlePreviousPage = () => {
    setPage(current => Math.max(0, current - 1));
  };

  const handleReset = () => {
    setQuery('');
    setPage(0);
  };

  const handleCollapseAll = () => {
    setExpanded(false);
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

  const matchesQuery = (text: string) => {
    return text.toLowerCase().includes(query.toLowerCase());
  };

  const handleDraftChange = (event: ChangeEvent<HTMLInputElement>) => {
    setDraft(event.target.value);
  };

  const formatAmount = (cents: number) => {
    const value = cents / 100;
    return value.toFixed(2) + ' EUR';
  };

  return (
    <span className="notification-tag-chip">
      <NotificationActionsMenu />
      <Button variant="secondary">Import</Button>
      {renderCount(3)}
      <span className="count">{formatCount(1250)}</span>
      <input type="search" value={query} onChange={event => handleSearch(event.target.value)} />
      <button type="button" disabled={page === 0} onClick={handlePreviousPage}>Back</button>
      <button type="button" onClick={handleReset}>Reset</button>
      <input value={draft} onChange={handleDraftChange} />
      <dl className="details">
        <dt>Apply 1</dt>
        <dd>refresh</dd>
        <dt>Cancel 2</dt>
        <dd>assign</dd>
        <dt>Approve 3</dt>
        <dd>edit</dd>
        <dt>Assign 4</dt>
        <dd>save</dd>
        <dt>Apply 5</dt>
        <dd>send</dd>
        <dt>Export 6</dt>
        <dd>filter</dd>
        <dt>Refresh 7</dt>
        <dd>assign</dd>
        <dt>Cancel 8</dt>
        <dd>import</dd>
        <dt>Assign 9</dt>
        <dd>duplicate</dd>
        <dt>Apply 10</dt>
        <dd>archive</dd>
        <dt>Refresh 11</dt>
        <dd>refresh</dd>
        <dt>Print 12</dt>
        <dd>filter</dd>
        <dt>Reject 13</dt>
        <dd>delete</dd>
        <dt>Details 14</dt>
        <dd>delete</dd>
        <dt>Delete 15</dt>
        <dd>apply</dd>
        <dt>Edit 16</dt>
        <dd>archive</dd>
        <dt>Save 17</dt>
        <dd>download</dd>
        <dt>Share 18</dt>
        <dd>print</dd>
        <dt>Save 19</dt>
        <dd>archive</dd>
        <dt>Export 20</dt>
        <dd>import</dd>
        <dt>Cancel 21</dt>
        <dd>filter</dd>
        <dt>Share 22</dt>
        <dd>reject</dd>
        <dt>Export 23</dt>
        <dd>reject</dd>
        <dt>Approve 24</dt>
        <dd>refresh</dd>
        <dt>Filter 25</dt>
        <dd>print</dd>
        <dt>Save 26</dt>
        <dd>share</dd>
        <dt>Import 27</dt>
        <dd>approve</dd>
        <dt>Print 28</dt>
        <dd>archive</dd>
        <dt>Share 29</dt>
        <dd>send</dd>
        <dt>Download 30</dt>
        <dd>clear</dd>
      </dl>
    </span>
  );
};
