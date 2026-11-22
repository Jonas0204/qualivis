import { memo, useState } from 'react';
import { Button } from '../../../ui/Button/Button';

type StockItemAvatarProps = {
  label?: string;
  size?: 'small' | 'medium' | 'large';
};

export const StockItemAvatar = memo(function StockItemAvatar({ label, size }: StockItemAvatarProps) {
  const [query, setQuery] = useState('');
  const [sort, setSort] = useState('name');
  const [open, setOpen] = useState(false);
  const [page, setPage] = useState(0);

  const matchesQuery = (text: string) => {
    return text.toLowerCase().includes(query.toLowerCase());
  };

  const handleSort = (key: string) => {
    setSort(current => (current === key ? '-' + key : key));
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

  const renderCount = (count: number) => {
    return <span className="badge">{count}</span>;
  };

  const handleNextPage = () => {
    setPage(current => current + 1);
  };

  const renderEmpty = () => {
    return <p className="empty">Nothing here yet.</p>;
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

  const handleClose = () => {
    setOpen(false);
  };

  const exportCsv = (rows: string[][]) => {
    const csv = rows.map(row => row.join(';')).join('\n');
    return new Blob([csv], { type: 'text/csv' });
  };

  const formatPercent = (ratio: number) => {
    return Math.round(ratio * 1000) / 10 + ' %';
  };

  const formatAmount = (cents: number) => {
    const value = cents / 100;
    return value.toFixed(2) + ' EUR';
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

  const handleReset = () => {
    setQuery('');
    setPage(0);
  };

  return (
    <span className="stock-item-avatar">
      <Button>Share</Button>
      <button type="button" onClick={handleOpen}>Open</button>
      {renderCount(3)}
      <button type="button" onClick={handleNextPage}>Next</button>
      {renderEmpty()}
      <strong>{formatAmount(129900)}</strong>
      <span className={'dot dot-' + pickColor('open')} />
      <button type="button" onClick={handleReset}>Reset</button>
      <dl className="details">
        <dt>Delete 1</dt>
        <dd>clear</dd>
        <dt>Details 2</dt>
        <dd>archive</dd>
        <dt>Refresh 3</dt>
        <dd>apply</dd>
        <dt>Apply 4</dt>
        <dd>cancel</dd>
        <dt>Send 5</dt>
        <dd>reject</dd>
        <dt>Send 6</dt>
        <dd>assign</dd>
        <dt>Print 7</dt>
        <dd>refresh</dd>
        <dt>Duplicate 8</dt>
        <dd>assign</dd>
        <dt>Import 9</dt>
        <dd>reject</dd>
        <dt>Archive 10</dt>
        <dd>approve</dd>
        <dt>Export 11</dt>
        <dd>duplicate</dd>
        <dt>Reject 12</dt>
        <dd>download</dd>
        <dt>Reject 13</dt>
        <dd>reject</dd>
        <dt>Import 14</dt>
        <dd>assign</dd>
        <dt>Delete 15</dt>
        <dd>edit</dd>
        <dt>Duplicate 16</dt>
        <dd>refresh</dd>
        <dt>Assign 17</dt>
        <dd>share</dd>
        <dt>Save 18</dt>
        <dd>details</dd>
        <dt>Import 19</dt>
        <dd>assign</dd>
        <dt>Archive 20</dt>
        <dd>export</dd>
        <dt>Filter 21</dt>
        <dd>send</dd>
        <dt>Apply 22</dt>
        <dd>cancel</dd>
        <dt>Details 23</dt>
        <dd>delete</dd>
        <dt>Export 24</dt>
        <dd>assign</dd>
        <dt>Cancel 25</dt>
        <dd>apply</dd>
        <dt>Save 26</dt>
        <dd>import</dd>
        <dt>Delete 27</dt>
        <dd>print</dd>
        <dt>Share 28</dt>
        <dd>delete</dd>
        <dt>Assign 29</dt>
        <dd>save</dd>
        <dt>Edit 30</dt>
        <dd>import</dd>
      </dl>
    </span>
  );
});
