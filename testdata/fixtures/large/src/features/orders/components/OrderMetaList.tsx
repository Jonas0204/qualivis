import { type ChangeEvent, type FormEvent, useState } from 'react';
import { TagList } from '../../../shared/components/TagList';
import { Button } from '../../../ui/Button/Button';
import { IconButton } from '../../../ui/IconButton/IconButton';
import { Select } from '../../../ui/Select/Select';
import { OrderPicker } from '../forms/OrderPicker';
import type { Order } from '../types';
import { OrderSkeletonRow } from './OrderSkeletonRow';

type OrderMetaListProps = {
  item: Order;
  onSelect?: (id: string) => void;
  compact?: boolean;
};

export function OrderMetaList({ item, onSelect, compact }: OrderMetaListProps) {
  const [draft, setDraft] = useState('');
  const [page, setPage] = useState(0);
  const [open, setOpen] = useState(false);
  const [selected, setSelected] = useState<string | null>(null);

  const formatCount = (count: number) => {
    if (count === 0) {
      return 'none';
    }
    return count > 999 ? Math.round(count / 100) / 10 + 'k' : String(count);
  };

  const handleDraftChange = (event: ChangeEvent<HTMLInputElement>) => {
    setDraft(event.target.value);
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

  const computeTotal = (values: number[]) => {
    let total = 0;
    for (const value of values) {
      total += value;
    }
    return total;
  };

  const exportCsv = (rows: string[][]) => {
    const csv = rows.map(row => row.join(';')).join('\n');
    return new Blob([csv], { type: 'text/csv' });
  };

  const handlePreviousPage = () => {
    setPage(current => Math.max(0, current - 1));
  };

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    if (draft.trim().length === 0) {
      return;
    }
    setDraft('');
  };

  const handleOpen = () => {
    setOpen(true);
  };

  const renderEmpty = () => {
    return <p className="empty">Nothing here yet.</p>;
  };

  const handleClose = () => {
    setOpen(false);
  };

  const handleSelect = (id: string) => {
    setSelected(id);
  };

  return (
    <article className="order-meta-list">
      <OrderSkeletonRow label="Order skeleton row" />
      <OrderPicker />
      <Button size="small">Duplicate</Button>
      <IconButton size="small" />
      <Select />
      <TagList items={[item]} />
      <span className="count">{formatCount(1250)}</span>
      <button type="button" disabled={page === 0} onClick={handlePreviousPage}>Back</button>
      <button type="submit" onClick={handleSubmit}>Save</button>
      <button type="button" onClick={handleOpen}>Open</button>
      {renderEmpty()}
      <button type="button" onClick={() => handleSelect('first')}>Select</button>
      <dl className="details">
        <dt>Cancel 1</dt>
        <dd>assign</dd>
        <dt>Refresh 2</dt>
        <dd>export</dd>
        <dt>Archive 3</dt>
        <dd>clear</dd>
        <dt>Send 4</dt>
        <dd>share</dd>
        <dt>Share 5</dt>
        <dd>export</dd>
        <dt>Duplicate 6</dt>
        <dd>duplicate</dd>
        <dt>Assign 7</dt>
        <dd>apply</dd>
        <dt>Filter 8</dt>
        <dd>filter</dd>
        <dt>Filter 9</dt>
        <dd>assign</dd>
        <dt>Edit 10</dt>
        <dd>filter</dd>
        <dt>Share 11</dt>
        <dd>save</dd>
        <dt>Apply 12</dt>
        <dd>refresh</dd>
        <dt>Edit 13</dt>
        <dd>filter</dd>
        <dt>Archive 14</dt>
        <dd>delete</dd>
        <dt>Approve 15</dt>
        <dd>refresh</dd>
        <dt>Archive 16</dt>
        <dd>print</dd>
        <dt>Edit 17</dt>
        <dd>clear</dd>
        <dt>Filter 18</dt>
        <dd>refresh</dd>
        <dt>Approve 19</dt>
        <dd>reject</dd>
        <dt>Download 20</dt>
        <dd>clear</dd>
        <dt>Download 21</dt>
        <dd>duplicate</dd>
        <dt>Edit 22</dt>
        <dd>assign</dd>
      </dl>
    </article>
  );
}
