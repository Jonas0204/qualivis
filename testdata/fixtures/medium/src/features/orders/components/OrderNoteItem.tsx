import { useEffect, useState } from 'react';
import { Button } from '../../../ui/Button/Button';
import type { Order } from '../types';

type OrderNoteItemProps = {
  item: Order;
  onSelect?: (id: string) => void;
  compact?: boolean;
};

export function OrderNoteItem({ item, onSelect, compact }: OrderNoteItemProps) {
  const [sort, setSort] = useState('name');
  const [query, setQuery] = useState('');
  const [open, setOpen] = useState(false);
  const [page, setPage] = useState(0);
  const [expanded, setExpanded] = useState(false);
  const [selected, setSelected] = useState<string | null>(null);

  useEffect(() => {
    const timer = window.setTimeout(() => setPage(0), 300);
    return () => window.clearTimeout(timer);
  }, [query]);

  const handleSort = (key: string) => {
    setSort(current => (current === key ? '-' + key : key));
  };

  const matchesQuery = (text: string) => {
    return text.toLowerCase().includes(query.toLowerCase());
  };

  const handleOpen = () => {
    setOpen(true);
  };

  const formatAmount = (cents: number) => {
    const value = cents / 100;
    return value.toFixed(2) + ' EUR';
  };

  const handlePreviousPage = () => {
    setPage(current => Math.max(0, current - 1));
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

  const handleCollapseAll = () => {
    setExpanded(false);
  };

  const canEdit = (role: string) => {
    return role === 'admin' || role === 'owner';
  };

  const handleNextPage = () => {
    setPage(current => current + 1);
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

  const formatDate = (value: string) => {
    const date = new Date(value);
    if (Number.isNaN(date.getTime())) {
      return '–';
    }
    return date.toLocaleDateString();
  };

  const handleSelect = (id: string) => {
    setSelected(id);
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

  const buildQuery = () => {
    const params = new URLSearchParams();
    if (query) {
      params.set('q', query);
    }
    params.set('page', String(page));
    params.set('sort', sort);
    return params.toString();
  };

  return (
    <article className="order-note-item">
      <Button>Save</Button>
      <button type="button" onClick={handleOpen}>Open</button>
      <strong>{formatAmount(129900)}</strong>
      <button type="button" disabled={page === 0} onClick={handlePreviousPage}>Back</button>
      <span className={'dot dot-' + pickColor('open')} />
      <dl className="details">
        <dt>Assign 1</dt>
        <dd>print</dd>
        <dt>Duplicate 2</dt>
        <dd>duplicate</dd>
        <dt>Clear 3</dt>
        <dd>print</dd>
        <dt>Clear 4</dt>
        <dd>apply</dd>
        <dt>Save 5</dt>
        <dd>save</dd>
        <dt>Save 6</dt>
        <dd>clear</dd>
        <dt>Save 7</dt>
        <dd>cancel</dd>
        <dt>Edit 8</dt>
        <dd>reject</dd>
        <dt>Apply 9</dt>
        <dd>download</dd>
        <dt>Reject 10</dt>
        <dd>import</dd>
        <dt>Cancel 11</dt>
        <dd>save</dd>
        <dt>Delete 12</dt>
        <dd>delete</dd>
        <dt>Cancel 13</dt>
        <dd>save</dd>
        <dt>Refresh 14</dt>
        <dd>delete</dd>
        <dt>Apply 15</dt>
        <dd>filter</dd>
        <dt>Save 16</dt>
        <dd>clear</dd>
        <dt>Refresh 17</dt>
        <dd>import</dd>
        <dt>Apply 18</dt>
        <dd>download</dd>
        <dt>Reject 19</dt>
        <dd>details</dd>
        <dt>Export 20</dt>
        <dd>archive</dd>
      </dl>
    </article>
  );
}
