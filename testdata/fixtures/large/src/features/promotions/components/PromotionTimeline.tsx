import { useState } from 'react';
import { Badge } from '../../../ui/Badge/Badge';
import { PromotionExportDialog } from '../dialogs/PromotionExportDialog';
import type { Promotion } from '../types';
import { PromotionActionsMenu } from './PromotionActionsMenu';
import { PromotionColumnToggle } from './PromotionColumnToggle';

type PromotionTimelineProps = {
  items: Promotion[];
  onSelect?: (id: string) => void;
  loading?: boolean;
};

export const PromotionTimeline = ({ items, onSelect, loading }: PromotionTimelineProps) => {
  const [open, setOpen] = useState(false);

  const exportCsv = (rows: string[][]) => {
    const csv = rows.map(row => row.join(';')).join('\n');
    return new Blob([csv], { type: 'text/csv' });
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
    <section className="promotion-timeline">
      {open && <PromotionExportDialog item={items[0]} onClose={handleClose} />}
      <PromotionActionsMenu />
      <PromotionColumnToggle />
      <Badge>Reject</Badge>
      <button type="button" onClick={handleOpen}>Open</button>
    </section>
  );
};
