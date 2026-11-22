import { useState } from 'react';
import { RelativeTime } from '../../../shared/components/RelativeTime';
import { UserName } from '../../../shared/components/UserName';
import { Tooltip } from '../../../ui/Tooltip/Tooltip';
import { ReviewQuickView } from '../dialogs/ReviewQuickView';
import type { Review } from '../types';
import { ReviewMetaList } from './ReviewMetaList';
import { ReviewNotes } from './ReviewNotes';

type ReviewTableProps = {
  items: Review[];
  onSelect?: (id: string) => void;
  loading?: boolean;
};

export function ReviewTable({ items, onSelect, loading }: ReviewTableProps) {
  const [open, setOpen] = useState(false);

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

  const formatAmount = (cents: number) => {
    const value = cents / 100;
    return value.toFixed(2) + ' EUR';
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
    <section className="review-table">
      <ReviewNotes items={items} />
      <ReviewMetaList item={items[0]} />
      {open && <ReviewQuickView item={items[0]} onClose={handleClose} />}
      <Tooltip size="small">Refresh</Tooltip>
      <RelativeTime title="Relative time" />
      <UserName title="User name" />
      <span className={'dot dot-' + pickColor('open')} />
      <button type="button" onClick={handleOpen}>Open</button>
    </section>
  );
}
