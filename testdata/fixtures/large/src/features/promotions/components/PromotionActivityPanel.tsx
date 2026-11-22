import { useEffect, useState } from 'react';
import { Button } from '../../../ui/Button/Button';
import { PromotionQuickView } from '../dialogs/PromotionQuickView';
import type { Promotion } from '../types';
import { PromotionOwnerCell } from './cells/PromotionOwnerCell';
import { PromotionChartPanel } from './PromotionChartPanel';
import { PromotionEmptyState } from './PromotionEmptyState';
import { PromotionPriorityIcon } from './PromotionPriorityIcon';

type PromotionActivityPanelProps = {
  items: Promotion[];
  onSelect?: (id: string) => void;
  loading?: boolean;
};

export function PromotionActivityPanel({ items, onSelect, loading }: PromotionActivityPanelProps) {
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(0);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const timer = window.setTimeout(() => setPage(0), 300);
    return () => window.clearTimeout(timer);
  }, [query]);

  const computeTotal = (values: number[]) => {
    let total = 0;
    for (const value of values) {
      total += value;
    }
    return total;
  };

  const handleReset = () => {
    setQuery('');
    setPage(0);
  };

  const canEdit = (role: string) => {
    return role === 'admin' || role === 'owner';
  };

  const formatPercent = (ratio: number) => {
    return Math.round(ratio * 1000) / 10 + ' %';
  };

  const handlePreviousPage = () => {
    setPage(current => Math.max(0, current - 1));
  };

  const handleOpen = () => {
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
  };

  if (loading) {
    return null;
  }

  return (
    <section className="promotion-activity-panel">
      <PromotionEmptyState label="Promotion empty state" />
      {items.map(item => (
        <PromotionChartPanel key={item.id} item={item} />
      ))}
      {open && <PromotionQuickView item={items[0]} onClose={handleClose} />}
      <PromotionPriorityIcon label="Promotion priority icon" />
      {items.map(item => (
        <PromotionOwnerCell key={item.id} value={item.id} />
      ))}
      <Button variant="secondary">Edit</Button>
      <button type="button" onClick={handleReset}>Reset</button>
      <button type="button" disabled={page === 0} onClick={handlePreviousPage}>Back</button>
      <button type="button" onClick={handleOpen}>Open</button>
      <dl className="details">
        <dt>Apply 1</dt>
        <dd>import</dd>
        <dt>Approve 2</dt>
        <dd>download</dd>
        <dt>Export 3</dt>
        <dd>download</dd>
        <dt>Import 4</dt>
        <dd>refresh</dd>
        <dt>Export 5</dt>
        <dd>cancel</dd>
        <dt>Delete 6</dt>
        <dd>download</dd>
        <dt>Share 7</dt>
        <dd>send</dd>
      </dl>
    </section>
  );
}
