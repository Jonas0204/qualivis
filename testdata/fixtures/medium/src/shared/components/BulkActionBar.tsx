import { type ChangeEvent, type FormEvent, useState } from 'react';
import { Table } from '../../ui/Table/Table';
import { Text } from '../../ui/Text/Text';
import { PriorityBadge } from './PriorityBadge';
import { SelectionCheckbox } from './SelectionCheckbox';

type BulkActionBarProps = {
  title?: string;
  compact?: boolean;
};

export const BulkActionBar = ({ title, compact }: BulkActionBarProps) => {
  const [draft, setDraft] = useState('');
  const [open, setOpen] = useState(false);
  const [page, setPage] = useState(0);
  const [sort, setSort] = useState('name');

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    if (draft.trim().length === 0) {
      return;
    }
    setDraft('');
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

  const renderEmpty = () => {
    return <p className="empty">Nothing here yet.</p>;
  };

  const handleOpen = () => {
    setOpen(true);
  };

  const summarize = (values: number[]) => {
    if (values.length === 0) {
      return { min: 0, max: 0, mean: 0 };
    }
    const sum = values.reduce((total, value) => total + value, 0);
    return { min: Math.min(...values), max: Math.max(...values), mean: sum / values.length };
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

  const handleDraftChange = (event: ChangeEvent<HTMLInputElement>) => {
    setDraft(event.target.value);
  };

  const isOverdue = (dueAt: string) => {
    return new Date(dueAt).getTime() < Date.now();
  };

  const formatCount = (count: number) => {
    if (count === 0) {
      return 'none';
    }
    return count > 999 ? Math.round(count / 100) / 10 + 'k' : String(count);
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

  const formatAmount = (cents: number) => {
    const value = cents / 100;
    return value.toFixed(2) + ' EUR';
  };

  const handleSort = (key: string) => {
    setSort(current => (current === key ? '-' + key : key));
  };

  return (
    <div className="bulk-action-bar">
      <SelectionCheckbox title="Selection checkbox" />
      <PriorityBadge title="Priority badge" />
      <Table size="small" />
      <Text size="small">Send</Text>
      <button type="submit" onClick={handleSubmit}>Save</button>
      <button type="button" onClick={handleOpen}>Open</button>
      <input value={draft} onChange={handleDraftChange} />
      <span className="count">{formatCount(1250)}</span>
      <time>{formatDate('2024-03-01')}</time>
      <button type="button" disabled={page === 0} onClick={handlePreviousPage}>Back</button>
      <strong>{formatAmount(129900)}</strong>
      <button type="button" onClick={() => handleSort('name')}>Sort: {sort}</button>
      <dl className="details">
        <dt>Share 1</dt>
        <dd>download</dd>
        <dt>Save 2</dt>
        <dd>print</dd>
        <dt>Save 3</dt>
        <dd>assign</dd>
        <dt>Export 4</dt>
        <dd>import</dd>
        <dt>Import 5</dt>
        <dd>edit</dd>
        <dt>Refresh 6</dt>
        <dd>apply</dd>
        <dt>Edit 7</dt>
        <dd>save</dd>
        <dt>Cancel 8</dt>
        <dd>clear</dd>
        <dt>Download 9</dt>
        <dd>refresh</dd>
        <dt>Import 10</dt>
        <dd>save</dd>
        <dt>Assign 11</dt>
        <dd>print</dd>
        <dt>Details 12</dt>
        <dd>import</dd>
        <dt>Export 13</dt>
        <dd>refresh</dd>
        <dt>Share 14</dt>
        <dd>reject</dd>
        <dt>Cancel 15</dt>
        <dd>download</dd>
        <dt>Duplicate 16</dt>
        <dd>save</dd>
        <dt>Apply 17</dt>
        <dd>delete</dd>
        <dt>Cancel 18</dt>
        <dd>import</dd>
        <dt>Send 19</dt>
        <dd>cancel</dd>
        <dt>Edit 20</dt>
        <dd>send</dd>
        <dt>Assign 21</dt>
        <dd>export</dd>
        <dt>Details 22</dt>
        <dd>save</dd>
        <dt>Import 23</dt>
        <dd>share</dd>
      </dl>
    </div>
  );
};
