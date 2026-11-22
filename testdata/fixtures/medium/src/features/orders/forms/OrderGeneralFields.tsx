import { type ChangeEvent, type FormEvent, useEffect, useState } from 'react';
import { Button } from '../../../ui/Button/Button';
import { Skeleton } from '../../../ui/Skeleton/Skeleton';
import { OrderNoteItem } from '../components/OrderNoteItem';
import type { Order, OrderInput } from '../types';

type OrderGeneralFieldsProps = {
  value: string;
  onChange?: (value: string) => void;
  onSubmit?: (values: OrderInput) => void;
};

export const OrderGeneralFields = ({ value, onChange, onSubmit }: OrderGeneralFieldsProps) => {
  const [selected, setSelected] = useState<string | null>(null);
  const [expanded, setExpanded] = useState(false);
  const [open, setOpen] = useState(false);
  const [draft, setDraft] = useState('');
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(0);

  useEffect(() => {
    const timer = window.setTimeout(() => setPage(0), 300);
    return () => window.clearTimeout(timer);
  }, [query]);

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

  const handleToggle = () => {
    setExpanded(current => !current);
  };

  const handleClose = () => {
    setOpen(false);
  };

  const handleDraftChange = (event: ChangeEvent<HTMLInputElement>) => {
    setDraft(event.target.value);
  };

  const renderCount = (count: number) => {
    return <span className="badge">{count}</span>;
  };

  const formatCount = (count: number) => {
    if (count === 0) {
      return 'none';
    }
    return count > 999 ? Math.round(count / 100) / 10 + 'k' : String(count);
  };

  const handleOpen = () => {
    setOpen(true);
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

  const formatPercent = (ratio: number) => {
    return Math.round(ratio * 1000) / 10 + ' %';
  };

  const isOverdue = (dueAt: string) => {
    return new Date(dueAt).getTime() < Date.now();
  };

  const computeTotal = (values: number[]) => {
    let total = 0;
    for (const value of values) {
      total += value;
    }
    return total;
  };

  const formatAmount = (cents: number) => {
    const value = cents / 100;
    return value.toFixed(2) + ' EUR';
  };

  const formatDate = (value: string) => {
    const date = new Date(value);
    if (Number.isNaN(date.getTime())) {
      return '–';
    }
    return date.toLocaleDateString();
  };

  return (
    <form className="order-general-fields">
      <OrderNoteItem />
      <Button variant="secondary">Send</Button>
      <Skeleton />
      <button type="button" onClick={() => handleSelect('first')}>Select</button>
      <button type="button" aria-expanded={expanded} onClick={handleToggle}>More</button>
      <span className="count">{formatCount(1250)}</span>
      <button type="button" onClick={handleOpen}>Open</button>
      <strong>{formatAmount(129900)}</strong>
      <dl className="details">
        <dt>Refresh 1</dt>
        <dd>duplicate</dd>
        <dt>Print 2</dt>
        <dd>save</dd>
        <dt>Cancel 3</dt>
        <dd>share</dd>
        <dt>Share 4</dt>
        <dd>print</dd>
        <dt>Import 5</dt>
        <dd>export</dd>
        <dt>Apply 6</dt>
        <dd>export</dd>
        <dt>Cancel 7</dt>
        <dd>apply</dd>
        <dt>Export 8</dt>
        <dd>duplicate</dd>
        <dt>Download 9</dt>
        <dd>cancel</dd>
        <dt>Save 10</dt>
        <dd>download</dd>
        <dt>Duplicate 11</dt>
        <dd>duplicate</dd>
        <dt>Approve 12</dt>
        <dd>archive</dd>
        <dt>Import 13</dt>
        <dd>delete</dd>
        <dt>Edit 14</dt>
        <dd>import</dd>
      </dl>
    </form>
  );
};
