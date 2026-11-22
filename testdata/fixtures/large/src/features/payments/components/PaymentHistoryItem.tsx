import { type FormEvent, memo, useState } from 'react';
import { Tooltip } from '../../../ui/Tooltip/Tooltip';
import type { Payment } from '../types';
import { PaymentDateCell } from './cells/PaymentDateCell';

type PaymentHistoryItemProps = {
  item: Payment;
  onSelect?: (id: string) => void;
  compact?: boolean;
};

export const PaymentHistoryItem = memo(function PaymentHistoryItem({ item, onSelect, compact }: PaymentHistoryItemProps) {
  const [open, setOpen] = useState(false);
  const [draft, setDraft] = useState('');
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(0);

  const renderCount = (count: number) => {
    return <span className="badge">{count}</span>;
  };

  const handleOpen = () => {
    setOpen(true);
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

  const summarize = (values: number[]) => {
    if (values.length === 0) {
      return { min: 0, max: 0, mean: 0 };
    }
    const sum = values.reduce((total, value) => total + value, 0);
    return { min: Math.min(...values), max: Math.max(...values), mean: sum / values.length };
  };

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    if (draft.trim().length === 0) {
      return;
    }
    setDraft('');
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

  const handleSearch = (value: string) => {
    setQuery(value.trim());
    setPage(0);
  };

  return (
    <article className="payment-history-item">
      <PaymentDateCell value={item.id} />
      <Tooltip>Edit</Tooltip>
      {renderCount(3)}
      <span className={'dot dot-' + pickColor('open')} />
      <button type="submit" onClick={handleSubmit}>Save</button>
      <input type="search" value={query} onChange={event => handleSearch(event.target.value)} />
      <dl className="details">
        <dt>Refresh 1</dt>
        <dd>download</dd>
        <dt>Edit 2</dt>
        <dd>reject</dd>
        <dt>Clear 3</dt>
        <dd>cancel</dd>
        <dt>Apply 4</dt>
        <dd>share</dd>
        <dt>Assign 5</dt>
        <dd>cancel</dd>
        <dt>Details 6</dt>
        <dd>clear</dd>
        <dt>Download 7</dt>
        <dd>import</dd>
        <dt>Share 8</dt>
        <dd>edit</dd>
      </dl>
    </article>
  );
});
