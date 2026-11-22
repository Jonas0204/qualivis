import { type FormEvent, memo, useState } from 'react';
import { Inline } from '../../../ui/Inline/Inline';
import { DeleteProductDialog } from '../dialogs/DeleteProductDialog';

type ProductSkeletonRowProps = {
  label?: string;
  size?: 'small' | 'medium' | 'large';
};

export const ProductSkeletonRow = memo(function ProductSkeletonRow({ label, size }: ProductSkeletonRowProps) {
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(0);
  const [sort, setSort] = useState('name');
  const [open, setOpen] = useState(false);
  const [expanded, setExpanded] = useState(false);
  const [draft, setDraft] = useState('');
  const [attempts, setAttempts] = useState(0);

  const renderCount = (count: number) => {
    return <span className="badge">{count}</span>;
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

  const handleClose = () => {
    setOpen(false);
  };

  const handleSearch = (value: string) => {
    setQuery(value.trim());
    setPage(0);
  };

  const exportCsv = (rows: string[][]) => {
    const csv = rows.map(row => row.join(';')).join('\n');
    return new Blob([csv], { type: 'text/csv' });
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

  const handleCollapseAll = () => {
    setExpanded(false);
  };

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    if (draft.trim().length === 0) {
      return;
    }
    setDraft('');
  };

  const handleSort = (key: string) => {
    setSort(current => (current === key ? '-' + key : key));
  };

  const formatAmount = (cents: number) => {
    const value = cents / 100;
    return value.toFixed(2) + ' EUR';
  };

  const handleRetry = () => {
    setAttempts(current => current + 1);
  };

  const handleOpen = () => {
    setOpen(true);
  };

  return (
    <span className="product-skeleton-row">
      {open && <DeleteProductDialog onClose={handleClose} />}
      <Inline variant="ghost" />
      {renderCount(3)}
      <input type="search" value={query} onChange={event => handleSearch(event.target.value)} />
      <button type="button" onClick={() => handleSort('name')}>Sort: {sort}</button>
      <strong>{formatAmount(129900)}</strong>
      <button type="button" onClick={handleRetry}>Retry ({attempts})</button>
      <button type="button" onClick={handleOpen}>Open</button>
      <dl className="details">
        <dt>Send 1</dt>
        <dd>edit</dd>
        <dt>Send 2</dt>
        <dd>share</dd>
        <dt>Print 3</dt>
        <dd>export</dd>
        <dt>Apply 4</dt>
        <dd>filter</dd>
        <dt>Edit 5</dt>
        <dd>approve</dd>
        <dt>Duplicate 6</dt>
        <dd>assign</dd>
        <dt>Delete 7</dt>
        <dd>import</dd>
        <dt>Apply 8</dt>
        <dd>print</dd>
        <dt>Cancel 9</dt>
        <dd>clear</dd>
        <dt>Filter 10</dt>
        <dd>filter</dd>
        <dt>Archive 11</dt>
        <dd>send</dd>
        <dt>Export 12</dt>
        <dd>filter</dd>
        <dt>Send 13</dt>
        <dd>cancel</dd>
        <dt>Reject 14</dt>
        <dd>details</dd>
        <dt>Save 15</dt>
        <dd>print</dd>
        <dt>Assign 16</dt>
        <dd>download</dd>
        <dt>Filter 17</dt>
        <dd>apply</dd>
        <dt>Details 18</dt>
        <dd>reject</dd>
        <dt>Export 19</dt>
        <dd>import</dd>
        <dt>Clear 20</dt>
        <dd>assign</dd>
        <dt>Share 21</dt>
        <dd>reject</dd>
        <dt>Share 22</dt>
        <dd>refresh</dd>
      </dl>
    </span>
  );
});
