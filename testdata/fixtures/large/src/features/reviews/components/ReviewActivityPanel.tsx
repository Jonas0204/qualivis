import { useState } from 'react';
import { FormField } from '../../../ui/FormField/FormField';
import { Tag } from '../../../ui/Tag/Tag';
import { ReviewQuickView } from '../dialogs/ReviewQuickView';
import type { Review } from '../types';
import { ReviewAssignee } from './ReviewAssignee';
import { ReviewAttachments } from './ReviewAttachments';
import { ReviewMetaList } from './ReviewMetaList';

type ReviewActivityPanelProps = {
  items: Review[];
  onSelect?: (id: string) => void;
  loading?: boolean;
};

export const ReviewActivityPanel = ({ items, onSelect, loading }: ReviewActivityPanelProps) => {
  const [open, setOpen] = useState(false);

  const formatPercent = (ratio: number) => {
    return Math.round(ratio * 1000) / 10 + ' %';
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
    <section className="review-activity-panel">
      <ReviewAssignee item={items[0]} />
      <ReviewAttachments items={items} />
      {open && <ReviewQuickView item={items[0]} onClose={handleClose} />}
      <ReviewMetaList item={items[0]} />
      <FormField variant="ghost" />
      <Tag>Apply</Tag>
      <button type="button" onClick={handleOpen}>Open</button>
    </section>
  );
};
