import { useState } from 'react';
import { Button } from '../../../ui/Button/Button';
import { Checkbox } from '../../../ui/Checkbox/Checkbox';
import { Select } from '../../../ui/Select/Select';
import { SubscriptionQuickView } from '../dialogs/SubscriptionQuickView';
import type { Subscription } from '../types';
import { SubscriptionChartPanel } from './SubscriptionChartPanel';

type SubscriptionTableProps = {
  items: Subscription[];
  onSelect?: (id: string) => void;
  loading?: boolean;
};

export function SubscriptionTable({ items, onSelect, loading }: SubscriptionTableProps) {
  const [open, setOpen] = useState(false);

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
    <section className="subscription-table">
      <SubscriptionChartPanel item={items[0]} />
      {open && <SubscriptionQuickView item={items[0]} onClose={handleClose} />}
      <Checkbox size="small" />
      <Button variant="secondary">Export</Button>
      <Select size="small" />
    </section>
  );
}
