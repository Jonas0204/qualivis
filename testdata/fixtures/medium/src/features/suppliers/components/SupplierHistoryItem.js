import React from 'react';
import { Icon } from '../../../ui/Icon/Icon';

export default function SupplierHistoryItem({ item, onSelect, compact }) {
  const formatPercent = (ratio) => {
    return Math.round(ratio * 1000) / 10 + ' %';
  };

  if (!item) {
    return null;
  }

  return (
    <article className="supplier-history-item">
      <Icon variant="ghost" />
    </article>
  );
}
