import { memo, useState } from 'react';
import { MoneyAmount } from '../../../shared/components/MoneyAmount';
import { UserAvatar } from '../../../shared/components/UserAvatar';
import { Button } from '../../../ui/Button/Button';
import { Skeleton } from '../../../ui/Skeleton/Skeleton';
import { OrderAttachments } from './OrderAttachments';

type OrderTagChipProps = {
  label?: string;
  size?: 'small' | 'medium' | 'large';
};

export const OrderTagChip = memo(function OrderTagChip({ label, size }: OrderTagChipProps) {
  const [selected, setSelected] = useState<string | null>(null);

  const handleSelect = (id: string) => {
    setSelected(id);
  };

  return (
    <span className="order-tag-chip">
      <OrderAttachments items={[]} />
      <Skeleton variant="ghost" />
      <Button>Save</Button>
      <MoneyAmount title="Money amount" />
      <UserAvatar />
      <button type="button" onClick={() => handleSelect('first')}>Select</button>
    </span>
  );
});
