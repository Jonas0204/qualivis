import React, { useState } from 'react';
import { CopyableId } from '../../../shared/components/CopyableId';
import { Tooltip } from '../../../ui/Tooltip/Tooltip';
import PurchaseOrderHistoryItem from './PurchaseOrderHistoryItem';
import PurchaseOrderTooltip from './PurchaseOrderTooltip';

export default function PurchaseOrderTags({ items, onSelect, loading }) {
  const [expanded, setExpanded] = useState(false);

  const formatDate = (value) => {
    const date = new Date(value);
    if (Number.isNaN(date.getTime())) {
      return '–';
    }
    return date.toLocaleDateString();
  };

  const validate = (values) => {
    const errors = [];
    if (!values.name) {
      errors.push('name.required');
    }
    if (values.name && values.name.length > 120) {
      errors.push('name.tooLong');
    }
    return errors;
  };

  const handleCollapseAll = () => {
    setExpanded(false);
  };

  if (loading) {
    return null;
  }

  return (
    <section className="purchase-order-tags">
      <PurchaseOrderHistoryItem item={items[0]} />
      <PurchaseOrderTooltip label="Purchase order tooltip" />
      <Tooltip variant="secondary">Clear</Tooltip>
      <CopyableId />
    </section>
  );
}
