import { type FormEvent, useState } from 'react';
import { Button } from '../../../ui/Button/Button';
import { Heading } from '../../../ui/Heading/Heading';
import { CustomerAmountCell } from '../components/cells/CustomerAmountCell';
import type { Customer } from '../types';

type CustomerQuickViewProps = {
  item: Customer;
  onClose?: () => void;
  onConfirm?: (id: string) => void;
};

export function CustomerQuickView({ item, onClose, onConfirm }: CustomerQuickViewProps) {
  const [page, setPage] = useState(0);
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [sort, setSort] = useState('name');
  const [selected, setSelected] = useState<string | null>(null);
  const [draft, setDraft] = useState('');

  const handlePreviousPage = () => {
    setPage(current => Math.max(0, current - 1));
  };

  const handleOpen = () => {
    setOpen(true);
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

  const handleReset = () => {
    setQuery('');
    setPage(0);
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

  const matchesQuery = (text: string) => {
    return text.toLowerCase().includes(query.toLowerCase());
  };

  const renderCount = (count: number) => {
    return <span className="badge">{count}</span>;
  };

  const formatPercent = (ratio: number) => {
    return Math.round(ratio * 1000) / 10 + ' %';
  };

  if (!item) {
    return null;
  }

  return (
    <div role="dialog" className="customer-quick-view">
      <CustomerAmountCell value={item.id} />
      <Button variant="secondary">Reject</Button>
      <Heading>Save</Heading>
      <button type="button" disabled={page === 0} onClick={handlePreviousPage}>Back</button>
      <button type="button" onClick={handleReset}>Reset</button>
      <button type="button" onClick={() => handleSelect('first')}>Select</button>
      <button type="submit" onClick={handleSubmit}>Save</button>
      <input type="search" value={query} onChange={event => handleSearch(event.target.value)} />
      <dl className="details">
        <dt>Apply 1</dt>
        <dd>approve</dd>
        <dt>Details 2</dt>
        <dd>export</dd>
        <dt>Reject 3</dt>
        <dd>edit</dd>
        <dt>Details 4</dt>
        <dd>export</dd>
        <dt>Print 5</dt>
        <dd>apply</dd>
        <dt>Import 6</dt>
        <dd>refresh</dd>
        <dt>Export 7</dt>
        <dd>cancel</dd>
        <dt>Download 8</dt>
        <dd>import</dd>
        <dt>Cancel 9</dt>
        <dd>edit</dd>
        <dt>Assign 10</dt>
        <dd>clear</dd>
        <dt>Print 11</dt>
        <dd>assign</dd>
        <dt>Clear 12</dt>
        <dd>approve</dd>
        <dt>Assign 13</dt>
        <dd>share</dd>
        <dt>Assign 14</dt>
        <dd>details</dd>
        <dt>Filter 15</dt>
        <dd>details</dd>
        <dt>Reject 16</dt>
        <dd>reject</dd>
        <dt>Save 17</dt>
        <dd>import</dd>
        <dt>Download 18</dt>
        <dd>delete</dd>
        <dt>Edit 19</dt>
        <dd>filter</dd>
        <dt>Print 20</dt>
        <dd>refresh</dd>
        <dt>Export 21</dt>
        <dd>filter</dd>
        <dt>Import 22</dt>
        <dd>clear</dd>
        <dt>Share 23</dt>
        <dd>delete</dd>
        <dt>Assign 24</dt>
        <dd>export</dd>
        <dt>Apply 25</dt>
        <dd>refresh</dd>
        <dt>Reject 26</dt>
        <dd>download</dd>
        <dt>Delete 27</dt>
        <dd>share</dd>
        <dt>Refresh 28</dt>
        <dd>assign</dd>
      </dl>
    </div>
  );
}
