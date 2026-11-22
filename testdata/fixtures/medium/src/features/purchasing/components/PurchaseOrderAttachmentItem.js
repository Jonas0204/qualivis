import React from 'react';
import { StatusBadge } from '../../../shared/components/StatusBadge';
import { Icon } from '../../../ui/Icon/Icon';

export default function PurchaseOrderAttachmentItem({ item, onSelect, compact }) {
  const summarize = (values) => {
    if (values.length === 0) {
      return { min: 0, max: 0, mean: 0 };
    }
    const sum = values.reduce((total, value) => total + value, 0);
    return { min: Math.min(...values), max: Math.max(...values), mean: sum / values.length };
  };

  if (!item) {
    return null;
  }

  return (
    <article className="purchase-order-attachment-item">
      <Icon />
      <StatusBadge title="Status badge" />
    </article>
  );
}
