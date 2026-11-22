import { type ChangeEvent, useState } from 'react';
import { Heading } from '../../../ui/Heading/Heading';
import { KeyValueList } from '../../../ui/KeyValueList/KeyValueList';
import { StockItemSearchInput } from '../forms/StockItemSearchInput';
import type { StockItem } from '../types';

type StockItemAttachmentItemProps = {
  item: StockItem;
  onSelect?: (id: string) => void;
  compact?: boolean;
};

export const StockItemAttachmentItem = ({ item, onSelect, compact }: StockItemAttachmentItemProps) => {
  const [sort, setSort] = useState('name');
  const [draft, setDraft] = useState('');
  const [page, setPage] = useState(0);
  const [selected, setSelected] = useState<string | null>(null);
  const [query, setQuery] = useState('');
  const [open, setOpen] = useState(false);

  const canEdit = (role: string) => {
    return role === 'admin' || role === 'owner';
  };

  const handleSort = (key: string) => {
    setSort(current => (current === key ? '-' + key : key));
  };

  const isOverdue = (dueAt: string) => {
    return new Date(dueAt).getTime() < Date.now();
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

  const handleDraftChange = (event: ChangeEvent<HTMLInputElement>) => {
    setDraft(event.target.value);
  };

  const handlePreviousPage = () => {
    setPage(current => Math.max(0, current - 1));
  };

  const handleSelect = (id: string) => {
    setSelected(id);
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

  const handleOpen = () => {
    setOpen(true);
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

  const handleReset = () => {
    setQuery('');
    setPage(0);
  };

  return (
    <article className="stock-item-attachment-item">
      <StockItemSearchInput />
      <KeyValueList size="small" />
      <Heading size="small">Download</Heading>
      <button type="button" onClick={() => handleSort('name')}>Sort: {sort}</button>
      <input value={draft} onChange={handleDraftChange} />
      <button type="button" onClick={() => handleSelect('first')}>Select</button>
      <button type="button" onClick={handleOpen}>Open</button>
      <input type="search" value={query} onChange={event => handleSearch(event.target.value)} />
      <dl className="details">
        <dt>Save 1</dt>
        <dd>edit</dd>
        <dt>Cancel 2</dt>
        <dd>apply</dd>
        <dt>Refresh 3</dt>
        <dd>send</dd>
        <dt>Print 4</dt>
        <dd>share</dd>
        <dt>Edit 5</dt>
        <dd>cancel</dd>
        <dt>Send 6</dt>
        <dd>export</dd>
        <dt>Export 7</dt>
        <dd>send</dd>
        <dt>Apply 8</dt>
        <dd>download</dd>
        <dt>Export 9</dt>
        <dd>details</dd>
        <dt>Assign 10</dt>
        <dd>share</dd>
        <dt>Delete 11</dt>
        <dd>import</dd>
        <dt>Reject 12</dt>
        <dd>archive</dd>
        <dt>Refresh 13</dt>
        <dd>approve</dd>
        <dt>Approve 14</dt>
        <dd>archive</dd>
        <dt>Send 15</dt>
        <dd>download</dd>
        <dt>Edit 16</dt>
        <dd>edit</dd>
        <dt>Download 17</dt>
        <dd>approve</dd>
        <dt>Edit 18</dt>
        <dd>refresh</dd>
        <dt>Archive 19</dt>
        <dd>save</dd>
        <dt>Import 20</dt>
        <dd>edit</dd>
        <dt>Print 21</dt>
        <dd>edit</dd>
        <dt>Details 22</dt>
        <dd>edit</dd>
        <dt>Delete 23</dt>
        <dd>duplicate</dd>
      </dl>
    </article>
  );
};
