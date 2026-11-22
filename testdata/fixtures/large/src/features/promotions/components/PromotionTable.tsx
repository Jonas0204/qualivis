import { type FormEvent, useState } from 'react';
import { LoadingOverlay } from '../../../shared/components/LoadingOverlay';
import { Button } from '../../../ui/Button/Button';
import { EmptyState } from '../../../ui/EmptyState/EmptyState';
import { Tag } from '../../../ui/Tag/Tag';
import { PriceListPicker } from '../../pricing/forms/PriceListPicker';
import { PromotionQuickView } from '../dialogs/PromotionQuickView';
import type { Promotion } from '../types';
import { PromotionHistoryItem } from './PromotionHistoryItem';
import { PromotionPriorityIcon } from './PromotionPriorityIcon';

type PromotionTableProps = {
  items: Promotion[];
  onSelect?: (id: string) => void;
  loading?: boolean;
};

export function PromotionTable({ items, onSelect, loading }: PromotionTableProps) {
  const [draft, setDraft] = useState('');
  const [open, setOpen] = useState(false);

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

  const handleClose = () => {
    setOpen(false);
  };

  if (loading) {
    return null;
  }

  return (
    <section className="promotion-table">
      {open && <PromotionQuickView item={items[0]} onClose={handleClose} />}
      <PromotionPriorityIcon label="Promotion priority icon" />
      {items.map(item => (
        <PromotionHistoryItem key={item.id} item={item} />
      ))}
      <EmptyState size="small" />
      <Button>Apply</Button>
      <Tag size="small">Refresh</Tag>
      <LoadingOverlay />
      <PriceListPicker />
      <button type="submit" onClick={handleSubmit}>Save</button>
      <button type="button" onClick={handleOpen}>Open</button>
    </section>
  );
}
