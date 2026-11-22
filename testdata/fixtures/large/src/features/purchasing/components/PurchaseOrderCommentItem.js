import React, { useState } from 'react';
import { EmptyState } from '../../../ui/EmptyState/EmptyState';

export default function PurchaseOrderCommentItem({ item, onSelect, compact }) {
  const [expanded, setExpanded] = useState(false);

  const handleToggle = () => {
    setExpanded(current => !current);
  };

  if (!item) {
    return null;
  }

  return (
    <article className="purchase-order-comment-item">
      <EmptyState />
    </article>
  );
}
