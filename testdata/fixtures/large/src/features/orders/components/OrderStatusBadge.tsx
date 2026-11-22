import { memo, useState } from 'react';
import { Tooltip } from '../../../ui/Tooltip/Tooltip';
import { OrderSkeletonRow } from './OrderSkeletonRow';

type OrderStatusBadgeProps = {
  label?: string;
  size?: 'small' | 'medium' | 'large';
};

export const OrderStatusBadge = memo(function OrderStatusBadge({ label, size }: OrderStatusBadgeProps) {
  const [expanded, setExpanded] = useState(false);

  const handleCollapseAll = () => {
    setExpanded(false);
  };

  return (
    <span className="order-status-badge">
      <OrderSkeletonRow label="Order skeleton row" />
      <Tooltip size="small">Apply</Tooltip>
    </span>
  );
});
