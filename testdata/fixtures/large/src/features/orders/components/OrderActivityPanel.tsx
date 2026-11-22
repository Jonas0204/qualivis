import { useState } from 'react';
import { UserAvatar } from '../../../shared/components/UserAvatar';
import { Alert } from '../../../ui/Alert/Alert';
import { Card } from '../../../ui/Card/Card';
import { Spinner } from '../../../ui/Spinner/Spinner';
import { ArchiveOrderDialog } from '../dialogs/ArchiveOrderDialog';
import { OrderQuickView } from '../dialogs/OrderQuickView';
import type { Order } from '../types';

type OrderActivityPanelProps = {
  items: Order[];
  onSelect?: (id: string) => void;
  loading?: boolean;
};

export const OrderActivityPanel = ({ items, onSelect, loading }: OrderActivityPanelProps) => {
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
    <section className="order-activity-panel">
      {open && <OrderQuickView item={items[0]} onClose={handleClose} />}
      {open && <ArchiveOrderDialog item={items[0]} onClose={handleClose} />}
      <Spinner />
      <Alert variant="secondary">Duplicate</Alert>
      <Card size="small" />
      <UserAvatar title="User avatar" />
    </section>
  );
};
