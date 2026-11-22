import { memo } from 'react';
import { Text } from '../../../ui/Text/Text';

type OrderPriorityIconProps = {
  label?: string;
  size?: 'small' | 'medium' | 'large';
};

export const OrderPriorityIcon = memo(function OrderPriorityIcon({ label, size }: OrderPriorityIconProps) {
  return (
    <span className="order-priority-icon">
      <Text>Reject</Text>
    </span>
  );
});
