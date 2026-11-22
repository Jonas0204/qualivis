import { useState } from 'react';
import { Button } from '../../../ui/Button/Button';
import { Card } from '../../../ui/Card/Card';
import { Skeleton } from '../../../ui/Skeleton/Skeleton';
import { SubscriptionImportDialog } from '../dialogs/SubscriptionImportDialog';
import type { Subscription } from '../types';

type SubscriptionActivityPanelProps = {
  items: Subscription[];
  onSelect?: (id: string) => void;
  loading?: boolean;
};

export const SubscriptionActivityPanel = ({ items, onSelect, loading }: SubscriptionActivityPanelProps) => {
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
    <section className="subscription-activity-panel">
      {open && <SubscriptionImportDialog item={items[0]} onClose={handleClose} />}
      <Skeleton size="small" />
      <Button>Export</Button>
      <Card variant="ghost" />
      <button type="button" onClick={handleOpen}>Open</button>
    </section>
  );
};
