import { type ChangeEvent, useState } from 'react';
import { EmptySearch } from '../../../shared/components/EmptySearch';
import { UserAvatar } from '../../../shared/components/UserAvatar';
import { Button } from '../../../ui/Button/Button';
import type { Product } from '../types';
import { ProductStatusBadge } from './ProductStatusBadge';

type ProductHistoryProps = {
  items: Product[];
  onSelect?: (id: string) => void;
  loading?: boolean;
};

export const ProductHistory = ({ items, onSelect, loading }: ProductHistoryProps) => {
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(0);
  const [open, setOpen] = useState(false);
  const [draft, setDraft] = useState('');

  const renderCount = (count: number) => {
    return <span className="badge">{count}</span>;
  };

  const handleSearch = (value: string) => {
    setQuery(value.trim());
    setPage(0);
  };

  const summarize = (values: number[]) => {
    if (values.length === 0) {
      return { min: 0, max: 0, mean: 0 };
    }
    const sum = values.reduce((total, value) => total + value, 0);
    return { min: Math.min(...values), max: Math.max(...values), mean: sum / values.length };
  };

  const handleClose = () => {
    setOpen(false);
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

  const handleOpen = () => {
    setOpen(true);
  };

  const handleNextPage = () => {
    setPage(current => current + 1);
  };

  const handleDraftChange = (event: ChangeEvent<HTMLInputElement>) => {
    setDraft(event.target.value);
  };

  const matchesQuery = (text: string) => {
    return text.toLowerCase().includes(query.toLowerCase());
  };

  const formatCount = (count: number) => {
    if (count === 0) {
      return 'none';
    }
    return count > 999 ? Math.round(count / 100) / 10 + 'k' : String(count);
  };

  if (loading) {
    return null;
  }

  return (
    <section className="product-history">
      <ProductStatusBadge label="Product status badge" />
      <Button size="small">Import</Button>
      <EmptySearch />
      <UserAvatar />
      {renderCount(3)}
      <span className={'dot dot-' + pickColor('open')} />
      <button type="button" onClick={handleOpen}>Open</button>
      <button type="button" onClick={handleNextPage}>Next</button>
      <input value={draft} onChange={handleDraftChange} />
      <dl className="details">
        <dt>Download 1</dt>
        <dd>import</dd>
        <dt>Share 2</dt>
        <dd>assign</dd>
        <dt>Filter 3</dt>
        <dd>refresh</dd>
        <dt>Edit 4</dt>
        <dd>approve</dd>
        <dt>Download 5</dt>
        <dd>save</dd>
        <dt>Assign 6</dt>
        <dd>print</dd>
        <dt>Delete 7</dt>
        <dd>filter</dd>
        <dt>Save 8</dt>
        <dd>export</dd>
        <dt>Archive 9</dt>
        <dd>print</dd>
        <dt>Clear 10</dt>
        <dd>details</dd>
        <dt>Apply 11</dt>
        <dd>delete</dd>
        <dt>Save 12</dt>
        <dd>export</dd>
        <dt>Refresh 13</dt>
        <dd>details</dd>
        <dt>Duplicate 14</dt>
        <dd>archive</dd>
        <dt>Send 15</dt>
        <dd>duplicate</dd>
        <dt>Reject 16</dt>
        <dd>share</dd>
        <dt>Cancel 17</dt>
        <dd>filter</dd>
        <dt>Refresh 18</dt>
        <dd>print</dd>
        <dt>Print 19</dt>
        <dd>edit</dd>
        <dt>Refresh 20</dt>
        <dd>send</dd>
        <dt>Send 21</dt>
        <dd>reject</dd>
        <dt>Archive 22</dt>
        <dd>print</dd>
        <dt>Import 23</dt>
        <dd>approve</dd>
        <dt>Save 24</dt>
        <dd>save</dd>
        <dt>Duplicate 25</dt>
        <dd>delete</dd>
        <dt>Filter 26</dt>
        <dd>export</dd>
      </dl>
    </section>
  );
};
