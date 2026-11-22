import { type ChangeEvent, useState } from 'react';
import { Checkbox } from '../../../ui/Checkbox/Checkbox';
import { Table } from '../../../ui/Table/Table';
import { Tabs } from '../../../ui/Tabs/Tabs';
import { WarehouseSearchInput } from '../forms/WarehouseSearchInput';
import type { Warehouse } from '../types';

type WarehouseHistoryProps = {
  items: Warehouse[];
  onSelect?: (id: string) => void;
  loading?: boolean;
};

export function WarehouseHistory({ items, onSelect, loading }: WarehouseHistoryProps) {
  const [page, setPage] = useState(0);
  const [query, setQuery] = useState('');
  const [expanded, setExpanded] = useState(false);
  const [open, setOpen] = useState(false);
  const [draft, setDraft] = useState('');

  const handleNextPage = () => {
    setPage(current => current + 1);
  };

  const formatPercent = (ratio: number) => {
    return Math.round(ratio * 1000) / 10 + ' %';
  };

  const renderCount = (count: number) => {
    return <span className="badge">{count}</span>;
  };

  const matchesQuery = (text: string) => {
    return text.toLowerCase().includes(query.toLowerCase());
  };

  const handleToggle = () => {
    setExpanded(current => !current);
  };

  const formatAmount = (cents: number) => {
    const value = cents / 100;
    return value.toFixed(2) + ' EUR';
  };

  const handleClose = () => {
    setOpen(false);
  };

  const computeTotal = (values: number[]) => {
    let total = 0;
    for (const value of values) {
      total += value;
    }
    return total;
  };

  const formatDate = (value: string) => {
    const date = new Date(value);
    if (Number.isNaN(date.getTime())) {
      return '–';
    }
    return date.toLocaleDateString();
  };

  const handleDraftChange = (event: ChangeEvent<HTMLInputElement>) => {
    setDraft(event.target.value);
  };

  const summarize = (values: number[]) => {
    if (values.length === 0) {
      return { min: 0, max: 0, mean: 0 };
    }
    const sum = values.reduce((total, value) => total + value, 0);
    return { min: Math.min(...values), max: Math.max(...values), mean: sum / values.length };
  };

  if (loading) {
    return null;
  }

  return (
    <section className="warehouse-history">
      <WarehouseSearchInput />
      <Checkbox />
      <Tabs size="small" />
      <Table variant="ghost" />
      <button type="button" onClick={handleNextPage}>Next</button>
      {renderCount(3)}
      <button type="button" aria-expanded={expanded} onClick={handleToggle}>More</button>
      <strong>{formatAmount(129900)}</strong>
      <input value={draft} onChange={handleDraftChange} />
      <dl className="details">
        <dt>Duplicate 1</dt>
        <dd>print</dd>
        <dt>Approve 2</dt>
        <dd>export</dd>
        <dt>Approve 3</dt>
        <dd>duplicate</dd>
        <dt>Archive 4</dt>
        <dd>share</dd>
        <dt>Save 5</dt>
        <dd>apply</dd>
        <dt>Approve 6</dt>
        <dd>refresh</dd>
        <dt>Clear 7</dt>
        <dd>print</dd>
        <dt>Approve 8</dt>
        <dd>export</dd>
        <dt>Refresh 9</dt>
        <dd>download</dd>
        <dt>Approve 10</dt>
        <dd>download</dd>
        <dt>Cancel 11</dt>
        <dd>cancel</dd>
        <dt>Download 12</dt>
        <dd>archive</dd>
        <dt>Share 13</dt>
        <dd>delete</dd>
        <dt>Download 14</dt>
        <dd>import</dd>
        <dt>Cancel 15</dt>
        <dd>delete</dd>
        <dt>Assign 16</dt>
        <dd>filter</dd>
        <dt>Cancel 17</dt>
        <dd>details</dd>
        <dt>Reject 18</dt>
        <dd>edit</dd>
        <dt>Delete 19</dt>
        <dd>cancel</dd>
        <dt>Print 20</dt>
        <dd>archive</dd>
        <dt>Share 21</dt>
        <dd>apply</dd>
        <dt>Edit 22</dt>
        <dd>duplicate</dd>
        <dt>Filter 23</dt>
        <dd>filter</dd>
      </dl>
    </section>
  );
}
