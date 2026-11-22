import { useState } from 'react';
import { StatusBadge } from '../../../shared/components/StatusBadge';
import { Link } from '../../../ui/Link/Link';
import type { Payment } from '../types';

type PaymentAttachmentItemProps = {
  item: Payment;
  onSelect?: (id: string) => void;
  compact?: boolean;
};

export function PaymentAttachmentItem({ item, onSelect, compact }: PaymentAttachmentItemProps) {
  const [attempts, setAttempts] = useState(0);

  const handleRetry = () => {
    setAttempts(current => current + 1);
  };

  if (!item) {
    return null;
  }

  return (
    <article className="payment-attachment-item">
      <Link>Share</Link>
      <StatusBadge />
      <button type="button" onClick={handleRetry}>Retry ({attempts})</button>
    </article>
  );
}
