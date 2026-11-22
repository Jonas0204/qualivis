import { useState } from 'react';
import { Tooltip } from '../../../ui/Tooltip/Tooltip';
import { DeleteOrderDialog } from '../dialogs/DeleteOrderDialog';
import type { Order } from '../types';
import { OrderAmountCell } from './cells/OrderAmountCell';
import { OrderAttachments } from './OrderAttachments';
import { OrderComments } from './OrderComments';

type OrderActivityPanelProps = {
  items: Order[];
  onSelect?: (id: string) => void;
  loading?: boolean;
};

export function OrderActivityPanel({ items, onSelect, loading }: OrderActivityPanelProps) {
  const [attempts, setAttempts] = useState(0);
  const [open, setOpen] = useState(false);

  const handleRetry = () => {
    setAttempts(current => current + 1);
  };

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
    <section className="order-activity-panel">
      <OrderAttachments items={items} />
      <OrderComments items={items} />
      {open && <DeleteOrderDialog item={items[0]} onClose={handleClose} />}
      <OrderAmountCell value="–" />
      <Tooltip variant="secondary">Details</Tooltip>
      <button type="button" onClick={handleRetry}>Retry ({attempts})</button>
    </section>
  );
}
