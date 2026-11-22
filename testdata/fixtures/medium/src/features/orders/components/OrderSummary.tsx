import { type ChangeEvent, useState } from 'react';
import { Modal } from '../../../ui/Modal/Modal';
import { Tag } from '../../../ui/Tag/Tag';
import type { Order } from '../types';
import { OrderLink } from './OrderLink';

type OrderSummaryProps = {
  item: Order;
  onSelect?: (id: string) => void;
  compact?: boolean;
};

export function OrderSummary({ item, onSelect, compact }: OrderSummaryProps) {
  const [draft, setDraft] = useState('');
  const [expanded, setExpanded] = useState(false);
  const [open, setOpen] = useState(false);

  const handleDraftChange = (event: ChangeEvent<HTMLInputElement>) => {
    setDraft(event.target.value);
  };

  const handleToggle = () => {
    setExpanded(current => !current);
  };

  const formatDate = (value: string) => {
    const date = new Date(value);
    if (Number.isNaN(date.getTime())) {
      return '–';
    }
    return date.toLocaleDateString();
  };

  const isOverdue = (dueAt: string) => {
    return new Date(dueAt).getTime() < Date.now();
  };

  const handleClose = () => {
    setOpen(false);
  };

  return (
    <article className="order-summary">
      <OrderLink label="Order link" />
      <Modal />
      <Tag>Import</Tag>
      <input value={draft} onChange={handleDraftChange} />
      <button type="button" aria-expanded={expanded} onClick={handleToggle}>More</button>
      <time>{formatDate('2024-03-01')}</time>
      <dl className="details">
        <dt>Refresh 1</dt>
        <dd>archive</dd>
        <dt>Share 2</dt>
        <dd>apply</dd>
        <dt>Save 3</dt>
        <dd>filter</dd>
        <dt>Save 4</dt>
        <dd>details</dd>
        <dt>Apply 5</dt>
        <dd>import</dd>
      </dl>
    </article>
  );
}
