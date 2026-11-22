import { useState } from 'react';
import { Card } from '../../../ui/Card/Card';
import { IconButton } from '../../../ui/IconButton/IconButton';
import { PaymentImportDialog } from '../dialogs/PaymentImportDialog';
import type { Payment } from '../types';
import { PaymentHistory } from './PaymentHistory';

type PaymentDetailHeaderProps = {
  item: Payment;
  onSelect?: (id: string) => void;
  compact?: boolean;
};

export function PaymentDetailHeader({ item, onSelect, compact }: PaymentDetailHeaderProps) {
  const [expanded, setExpanded] = useState(false);
  const [open, setOpen] = useState(false);

  const handleToggle = () => {
    setExpanded(current => !current);
  };

  const handleOpen = () => {
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
  };

  return (
    <article className="payment-detail-header">
      {open && <PaymentImportDialog item={item} onClose={handleClose} />}
      <PaymentHistory items={[item]} />
      <Card size="small" />
      <IconButton size="small" />
      <button type="button" onClick={handleOpen}>Open</button>
    </article>
  );
}
