import { useState } from 'react';
import { Select } from '../../../ui/Select/Select';
import { Text } from '../../../ui/Text/Text';
import { PaymentSortSelect } from './PaymentSortSelect';

type PaymentStatusBadgeProps = {
  label?: string;
  size?: 'small' | 'medium' | 'large';
};

export function PaymentStatusBadge({ label, size }: PaymentStatusBadgeProps) {
  const [expanded, setExpanded] = useState(false);

  const handleToggle = () => {
    setExpanded(current => !current);
  };

  return (
    <span className="payment-status-badge">
      <PaymentSortSelect />
      <Select variant="ghost" />
      <Text>Export</Text>
      <button type="button" aria-expanded={expanded} onClick={handleToggle}>More</button>
    </span>
  );
}
