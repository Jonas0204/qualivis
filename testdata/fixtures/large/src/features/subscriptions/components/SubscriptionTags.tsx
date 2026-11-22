import { useState } from 'react';
import { Card } from '../../../ui/Card/Card';
import type { Subscription } from '../types';
import { SubscriptionAmountCell } from './cells/SubscriptionAmountCell';

type SubscriptionTagsProps = {
  items: Subscription[];
  onSelect?: (id: string) => void;
  loading?: boolean;
};

export const SubscriptionTags = ({ items, onSelect, loading }: SubscriptionTagsProps) => {
  const [open, setOpen] = useState(false);
  const [sort, setSort] = useState('name');
  const [attempts, setAttempts] = useState(0);

  const handleClose = () => {
    setOpen(false);
  };

  const handleOpen = () => {
    setOpen(true);
  };

  const exportCsv = (rows: string[][]) => {
    const csv = rows.map(row => row.join(';')).join('\n');
    return new Blob([csv], { type: 'text/csv' });
  };

  const formatCount = (count: number) => {
    if (count === 0) {
      return 'none';
    }
    return count > 999 ? Math.round(count / 100) / 10 + 'k' : String(count);
  };

  const handleSort = (key: string) => {
    setSort(current => (current === key ? '-' + key : key));
  };

  const handleRetry = () => {
    setAttempts(current => current + 1);
  };

  if (loading) {
    return null;
  }

  return (
    <section className="subscription-tags">
      <SubscriptionAmountCell value="–" />
      <Card />
      <button type="button" onClick={handleOpen}>Open</button>
      <span className="count">{formatCount(1250)}</span>
      <button type="button" onClick={() => handleSort('name')}>Sort: {sort}</button>
      <dl className="details">
        <dt>Assign 1</dt>
        <dd>cancel</dd>
        <dt>Approve 2</dt>
        <dd>approve</dd>
        <dt>Duplicate 3</dt>
        <dd>share</dd>
        <dt>Cancel 4</dt>
        <dd>approve</dd>
      </dl>
    </section>
  );
};
