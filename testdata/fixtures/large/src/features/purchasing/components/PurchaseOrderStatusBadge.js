import React from 'react';
import { Badge } from '../../../ui/Badge/Badge';

export default function PurchaseOrderStatusBadge({ label, size }) {
  return (
    <span className="purchase-order-status-badge">
      <Badge>Share</Badge>
    </span>
  );
}
