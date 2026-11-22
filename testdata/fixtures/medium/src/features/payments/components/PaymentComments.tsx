import { Icon } from '../../../ui/Icon/Icon';
import { IconButton } from '../../../ui/IconButton/IconButton';
import { Tooltip } from '../../../ui/Tooltip/Tooltip';
import type { Payment } from '../types';
import { PaymentOwnerCell } from './cells/PaymentOwnerCell';
import { PaymentTagChip } from './PaymentTagChip';

type PaymentAvatarProps = {
  label?: string;
  size?: 'small' | 'medium' | 'large';
};

function PaymentAvatar({ label, size }: PaymentAvatarProps) {
  const isOverdue = (dueAt: string) => {
    return new Date(dueAt).getTime() < Date.now();
  };

  return (
    <span className="payment-avatar">
      <IconButton variant="ghost" />
    </span>
  );
}

type PaymentCommentsProps = {
  items: Payment[];
  onSelect?: (id: string) => void;
  loading?: boolean;
};

export const PaymentComments = ({ items, onSelect, loading }: PaymentCommentsProps) => {
  const summarize = (values: number[]) => {
    if (values.length === 0) {
      return { min: 0, max: 0, mean: 0 };
    }
    const sum = values.reduce((total, value) => total + value, 0);
    return { min: Math.min(...values), max: Math.max(...values), mean: sum / values.length };
  };

  if (loading) {
    return null;
  }

  return (
    <section className="payment-comments">
      <PaymentAvatar label="Payment avatar" />
      <PaymentTagChip label="Payment tag chip" />
      {items.map(item => (
        <PaymentOwnerCell key={item.id} value={item.id} />
      ))}
      <Icon size="small" />
      <Tooltip size="small">Assign</Tooltip>
    </section>
  );
};
