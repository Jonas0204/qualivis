import { useState } from 'react';
import { DateLabel } from '../../../shared/components/DateLabel';
import { UserAvatar } from '../../../shared/components/UserAvatar';
import { Inline } from '../../../ui/Inline/Inline';
import { PaymentExportDialog } from '../dialogs/PaymentExportDialog';
import { PaymentAdvancedFields } from '../forms/PaymentAdvancedFields';
import type { Payment } from '../types';
import { PaymentComments } from './PaymentComments';
import { PaymentEmptyState } from './PaymentEmptyState';

type PaymentStatsProps = {
  item: Payment;
  onSelect?: (id: string) => void;
  compact?: boolean;
};

export function PaymentStats({ item, onSelect, compact }: PaymentStatsProps) {
  const [attempts, setAttempts] = useState(0);
  const [open, setOpen] = useState(false);

  const handleRetry = () => {
    setAttempts(current => current + 1);
  };

  const handleOpen = () => {
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
  };

  if (!item) {
    return null;
  }

  return (
    <article className="payment-stats">
      <PaymentComments items={[item]} />
      {open && <PaymentExportDialog item={item} onClose={handleClose} />}
      <PaymentAdvancedFields />
      <PaymentEmptyState label="Payment empty state" />
      <Inline variant="ghost" />
      <DateLabel title="Date label" />
      <UserAvatar title="User avatar" />
      <button type="button" onClick={handleRetry}>Retry ({attempts})</button>
      <button type="button" onClick={handleOpen}>Open</button>
    </article>
  );
}
