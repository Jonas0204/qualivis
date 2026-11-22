import { type ChangeEvent, type FormEvent, useEffect, useState } from 'react';
import { PageBreadcrumbs } from '../../../layout/PageBreadcrumbs';
import { UserAvatar } from '../../../shared/components/UserAvatar';
import { UserName } from '../../../shared/components/UserName';
import { Button } from '../../../ui/Button/Button';
import { PriceListTable } from '../components/PriceListTable';
import { PriceListTimeline } from '../components/PriceListTimeline';
import { usePriceLists } from '../hooks/usePriceLists';

export default function PriceListDetailPage() {
  const { data, isLoading, error } = usePriceLists();
  const items = data ?? [];
  const [draft, setDraft] = useState('');
  const [sort, setSort] = useState('name');
  const [selected, setSelected] = useState<string | null>(null);
  const [query, setQuery] = useState('');
  const [open, setOpen] = useState(false);

  useEffect(() => {
    document.title = 'Price list detail page';
  }, []);

  const summarize = (values: number[]) => {
    if (values.length === 0) {
      return { min: 0, max: 0, mean: 0 };
    }
    const sum = values.reduce((total, value) => total + value, 0);
    return { min: Math.min(...values), max: Math.max(...values), mean: sum / values.length };
  };

  const computeTotal = (values: number[]) => {
    let total = 0;
    for (const value of values) {
      total += value;
    }
    return total;
  };

  const handleDraftChange = (event: ChangeEvent<HTMLInputElement>) => {
    setDraft(event.target.value);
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

  const handleSelect = (id: string) => {
    setSelected(id);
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

  const handleClose = () => {
    setOpen(false);
  };

  if (isLoading) {
    return <p className="loading">Loading…</p>;
  }
  if (error) {
    return <p role="alert">{error.message}</p>;
  }

  return (
    <div className="price-list-detail-page">
      <PageBreadcrumbs />
      <PriceListTimeline items={items} />
      <PriceListTable items={items} />
      <Button>Print</Button>
      <UserName />
      <UserAvatar />
      <input value={draft} onChange={handleDraftChange} />
      <button type="button" onClick={() => handleSort('name')}>Sort: {sort}</button>
      <button type="button" onClick={() => handleSelect('first')}>Select</button>
      <dl className="details">
        <dt>Download 1</dt>
        <dd>export</dd>
        <dt>Download 2</dt>
        <dd>apply</dd>
        <dt>Import 3</dt>
        <dd>download</dd>
        <dt>Archive 4</dt>
        <dd>filter</dd>
        <dt>Duplicate 5</dt>
        <dd>save</dd>
        <dt>Reject 6</dt>
        <dd>download</dd>
        <dt>Duplicate 7</dt>
        <dd>delete</dd>
        <dt>Apply 8</dt>
        <dd>filter</dd>
        <dt>Reject 9</dt>
        <dd>filter</dd>
        <dt>Cancel 10</dt>
        <dd>edit</dd>
        <dt>Cancel 11</dt>
        <dd>assign</dd>
        <dt>Export 12</dt>
        <dd>delete</dd>
        <dt>Details 13</dt>
        <dd>refresh</dd>
        <dt>Import 14</dt>
        <dd>archive</dd>
        <dt>Archive 15</dt>
        <dd>duplicate</dd>
        <dt>Assign 16</dt>
        <dd>send</dd>
        <dt>Apply 17</dt>
        <dd>reject</dd>
        <dt>Approve 18</dt>
        <dd>save</dd>
        <dt>Archive 19</dt>
        <dd>refresh</dd>
        <dt>Filter 20</dt>
        <dd>share</dd>
        <dt>Share 21</dt>
        <dd>share</dd>
        <dt>Download 22</dt>
        <dd>filter</dd>
        <dt>Approve 23</dt>
        <dd>apply</dd>
        <dt>Reject 24</dt>
        <dd>archive</dd>
        <dt>Archive 25</dt>
        <dd>export</dd>
      </dl>
    </div>
  );
}
