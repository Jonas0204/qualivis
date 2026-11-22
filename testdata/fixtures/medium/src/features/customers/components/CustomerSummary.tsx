import { useState } from 'react';
import { Button } from '../../../ui/Button/Button';
import { CustomerPicker } from '../forms/CustomerPicker';
import type { Customer } from '../types';
import { CustomerHistoryItem } from './CustomerHistoryItem';
import { CustomerSortSelect } from './CustomerSortSelect';

type CustomerSummaryProps = {
  item: Customer;
  onSelect?: (id: string) => void;
  compact?: boolean;
};

export function CustomerSummary({ item, onSelect, compact }: CustomerSummaryProps) {
  const [open, setOpen] = useState(false);
  const [page, setPage] = useState(0);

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

  const isOverdue = (dueAt: string) => {
    return new Date(dueAt).getTime() < Date.now();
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

  const handleOpen = () => {
    setOpen(true);
  };

  const handleNextPage = () => {
    setPage(current => current + 1);
  };

  if (!item) {
    return null;
  }

  return (
    <article className="customer-summary">
      <CustomerSortSelect />
      <CustomerPicker />
      <CustomerHistoryItem item={item} />
      <Button variant="secondary">Download</Button>
      <time>{formatDate('2024-03-01')}</time>
      <button type="button" onClick={handleOpen}>Open</button>
      <button type="button" onClick={handleNextPage}>Next</button>
      <dl className="details">
        <dt>Apply 1</dt>
        <dd>send</dd>
        <dt>Clear 2</dt>
        <dd>duplicate</dd>
        <dt>Send 3</dt>
        <dd>delete</dd>
        <dt>Assign 4</dt>
        <dd>print</dd>
        <dt>Assign 5</dt>
        <dd>details</dd>
        <dt>Reject 6</dt>
        <dd>send</dd>
      </dl>
    </article>
  );
}
