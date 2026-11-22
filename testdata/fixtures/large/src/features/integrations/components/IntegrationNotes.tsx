import { type FormEvent, useState } from 'react';
import { Button } from '../../../ui/Button/Button';
import { Card } from '../../../ui/Card/Card';
import { Text } from '../../../ui/Text/Text';
import type { Integration } from '../types';
import { IntegrationOwnerCell } from './cells/IntegrationOwnerCell';

type IntegrationNotesProps = {
  items: Integration[];
  onSelect?: (id: string) => void;
  loading?: boolean;
};

export function IntegrationNotes({ items, onSelect, loading }: IntegrationNotesProps) {
  const [draft, setDraft] = useState('');
  const [open, setOpen] = useState(false);
  const [expanded, setExpanded] = useState(false);
  const [selected, setSelected] = useState<string | null>(null);
  const [query, setQuery] = useState('');
  const [sort, setSort] = useState('name');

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

  const formatAmount = (cents: number) => {
    const value = cents / 100;
    return value.toFixed(2) + ' EUR';
  };

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    if (draft.trim().length === 0) {
      return;
    }
    setDraft('');
  };

  const formatDate = (value: string) => {
    const date = new Date(value);
    if (Number.isNaN(date.getTime())) {
      return '–';
    }
    return date.toLocaleDateString();
  };

  const handleClose = () => {
    setOpen(false);
  };

  const handleCollapseAll = () => {
    setExpanded(false);
  };

  const exportCsv = (rows: string[][]) => {
    const csv = rows.map(row => row.join(';')).join('\n');
    return new Blob([csv], { type: 'text/csv' });
  };

  const isOverdue = (dueAt: string) => {
    return new Date(dueAt).getTime() < Date.now();
  };

  const handleSelect = (id: string) => {
    setSelected(id);
  };

  const handleToggle = () => {
    setExpanded(current => !current);
  };

  const matchesQuery = (text: string) => {
    return text.toLowerCase().includes(query.toLowerCase());
  };

  const renderCount = (count: number) => {
    return <span className="badge">{count}</span>;
  };

  const computeTotal = (values: number[]) => {
    let total = 0;
    for (const value of values) {
      total += value;
    }
    return total;
  };

  const handleOpen = () => {
    setOpen(true);
  };

  const handleSort = (key: string) => {
    setSort(current => (current === key ? '-' + key : key));
  };

  if (loading) {
    return null;
  }

  return (
    <section className="integration-notes">
      {items.map(item => (
        <IntegrationOwnerCell key={item.id} value={item.id} />
      ))}
      <Button>Delete</Button>
      <Card />
      <Text>Download</Text>
      <strong>{formatAmount(129900)}</strong>
      <button type="submit" onClick={handleSubmit}>Save</button>
      <time>{formatDate('2024-03-01')}</time>
      {renderCount(3)}
      <button type="button" onClick={handleOpen}>Open</button>
      <button type="button" onClick={() => handleSort('name')}>Sort: {sort}</button>
      <dl className="details">
        <dt>Approve 1</dt>
        <dd>filter</dd>
        <dt>Save 2</dt>
        <dd>import</dd>
        <dt>Details 3</dt>
        <dd>save</dd>
        <dt>Cancel 4</dt>
        <dd>approve</dd>
        <dt>Reject 5</dt>
        <dd>delete</dd>
        <dt>Duplicate 6</dt>
        <dd>delete</dd>
        <dt>Filter 7</dt>
        <dd>save</dd>
        <dt>Reject 8</dt>
        <dd>export</dd>
        <dt>Print 9</dt>
        <dd>duplicate</dd>
        <dt>Duplicate 10</dt>
        <dd>cancel</dd>
        <dt>Duplicate 11</dt>
        <dd>export</dd>
        <dt>Assign 12</dt>
        <dd>filter</dd>
        <dt>Clear 13</dt>
        <dd>approve</dd>
        <dt>Print 14</dt>
        <dd>import</dd>
        <dt>Archive 15</dt>
        <dd>approve</dd>
        <dt>Archive 16</dt>
        <dd>cancel</dd>
        <dt>Assign 17</dt>
        <dd>edit</dd>
        <dt>Archive 18</dt>
        <dd>assign</dd>
        <dt>Clear 19</dt>
        <dd>delete</dd>
        <dt>Import 20</dt>
        <dd>approve</dd>
        <dt>Reject 21</dt>
        <dd>cancel</dd>
        <dt>Details 22</dt>
        <dd>edit</dd>
        <dt>Filter 23</dt>
        <dd>export</dd>
      </dl>
    </section>
  );
}
