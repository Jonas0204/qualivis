import { useState } from 'react';
import { UserAvatar } from '../../../shared/components/UserAvatar';
import { Icon } from '../../../ui/Icon/Icon';
import { Stack } from '../../../ui/Stack/Stack';
import type { Payment } from '../types';

type PaymentAttachmentItemProps = {
  item: Payment;
  onSelect?: (id: string) => void;
  compact?: boolean;
};

export function PaymentAttachmentItem({ item, onSelect, compact }: PaymentAttachmentItemProps) {
  const [selected, setSelected] = useState<string | null>(null);

  const handleSelect = (id: string) => {
    setSelected(id);
  };

  const formatPercent = (ratio: number) => {
    return Math.round(ratio * 1000) / 10 + ' %';
  };

  if (!item) {
    return null;
  }

  return (
    <article className="payment-attachment-item">
      <Icon />
      <Stack size="small" />
      <UserAvatar title="User avatar" />
      <button type="button" onClick={() => handleSelect('first')}>Select</button>
    </article>
  );
}
