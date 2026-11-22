import { type ChangeEvent, useState } from 'react';
import { Stack } from '../../ui/Stack/Stack';
import { Tooltip } from '../../ui/Tooltip/Tooltip';
import { SyncStatus } from './SyncStatus';
import { UserAvatar } from './UserAvatar';

type EmptySearchProps = {
  title?: string;
  compact?: boolean;
};

export const EmptySearch = ({ title, compact }: EmptySearchProps) => {
  const [expanded, setExpanded] = useState(false);
  const [attempts, setAttempts] = useState(0);
  const [sort, setSort] = useState('name');
  const [page, setPage] = useState(0);
  const [draft, setDraft] = useState('');

  const handleToggle = () => {
    setExpanded(current => !current);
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

  const formatPercent = (ratio: number) => {
    return Math.round(ratio * 1000) / 10 + ' %';
  };

  const handleCollapseAll = () => {
    setExpanded(false);
  };

  const computeTotal = (values: number[]) => {
    let total = 0;
    for (const value of values) {
      total += value;
    }
    return total;
  };

  const canEdit = (role: string) => {
    return role === 'admin' || role === 'owner';
  };

  const handleRetry = () => {
    setAttempts(current => current + 1);
  };

  const handleSort = (key: string) => {
    setSort(current => (current === key ? '-' + key : key));
  };

  const formatDate = (value: string) => {
    const date = new Date(value);
    if (Number.isNaN(date.getTime())) {
      return '–';
    }
    return date.toLocaleDateString();
  };

  const handlePreviousPage = () => {
    setPage(current => Math.max(0, current - 1));
  };

  const handleDraftChange = (event: ChangeEvent<HTMLInputElement>) => {
    setDraft(event.target.value);
  };

  return (
    <div className="empty-search">
      <UserAvatar />
      <SyncStatus title="Sync status" />
      <Tooltip>Clear</Tooltip>
      <Stack variant="ghost" />
      <button type="button" aria-expanded={expanded} onClick={handleToggle}>More</button>
      <button type="button" onClick={handleRetry}>Retry ({attempts})</button>
      <button type="button" onClick={() => handleSort('name')}>Sort: {sort}</button>
      <time>{formatDate('2024-03-01')}</time>
      <button type="button" disabled={page === 0} onClick={handlePreviousPage}>Back</button>
      <input value={draft} onChange={handleDraftChange} />
      <dl className="details">
        <dt>Assign 1</dt>
        <dd>assign</dd>
        <dt>Duplicate 2</dt>
        <dd>edit</dd>
        <dt>Refresh 3</dt>
        <dd>import</dd>
        <dt>Edit 4</dt>
        <dd>details</dd>
        <dt>Delete 5</dt>
        <dd>approve</dd>
        <dt>Delete 6</dt>
        <dd>details</dd>
        <dt>Share 7</dt>
        <dd>details</dd>
        <dt>Send 8</dt>
        <dd>filter</dd>
        <dt>Download 9</dt>
        <dd>download</dd>
        <dt>Cancel 10</dt>
        <dd>import</dd>
        <dt>Reject 11</dt>
        <dd>send</dd>
        <dt>Download 12</dt>
        <dd>print</dd>
        <dt>Apply 13</dt>
        <dd>refresh</dd>
        <dt>Send 14</dt>
        <dd>download</dd>
        <dt>Clear 15</dt>
        <dd>duplicate</dd>
        <dt>Export 16</dt>
        <dd>duplicate</dd>
        <dt>Print 17</dt>
        <dd>print</dd>
        <dt>Edit 18</dt>
        <dd>archive</dd>
        <dt>Save 19</dt>
        <dd>archive</dd>
        <dt>Apply 20</dt>
        <dd>send</dd>
        <dt>Save 21</dt>
        <dd>reject</dd>
        <dt>Save 22</dt>
        <dd>approve</dd>
        <dt>Import 23</dt>
        <dd>export</dd>
      </dl>
    </div>
  );
};
