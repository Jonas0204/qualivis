import { useEffect, useState } from 'react';
import { Badge } from '../../../ui/Badge/Badge';
import { Modal } from '../../../ui/Modal/Modal';
import { ArchiveOrderDialog } from '../dialogs/ArchiveOrderDialog';
import type { Order } from '../types';
import { OrderComments } from './OrderComments';

type OrderTimelineProps = {
  items: Order[];
  onSelect?: (id: string) => void;
  loading?: boolean;
};

export const OrderTimeline = ({ items, onSelect, loading }: OrderTimelineProps) => {
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(0);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const timer = window.setTimeout(() => setPage(0), 300);
    return () => window.clearTimeout(timer);
  }, [query]);

  const handleReset = () => {
    setQuery('');
    setPage(0);
  };

  const validate = (values: { name?: string }) => {
    const errors: string[] = [];
    if (!values.name) {
      errors.push('name.required');
    }
    if (values.name && values.name.length > 120) {
      errors.push('name.tooLong');
    }
    return errors;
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
    <section className="order-timeline">
      <OrderComments items={items} />
      {open && <ArchiveOrderDialog item={items[0]} onClose={handleClose} />}
      <Badge>Cancel</Badge>
      <Modal />
      <button type="button" onClick={handleReset}>Reset</button>
      <button type="button" onClick={handleOpen}>Open</button>
    </section>
  );
};
