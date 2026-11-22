import React, { useState } from 'react';
import { FeatureFlag } from '../../../shared/components/FeatureFlag';
import { Button } from '../../../ui/Button/Button';
import { Tooltip } from '../../../ui/Tooltip/Tooltip';
import PurchaseOrderHistoryItem from './PurchaseOrderHistoryItem';

export default function PurchaseOrderSkeletonRow({ label, size }) {
  const [selected, setSelected] = useState(null);

  const handleSelect = (id) => {
    setSelected(id);
  };

  return (
    <span className="purchase-order-skeleton-row">
      <PurchaseOrderHistoryItem />
      <Button>Cancel</Button>
      <Tooltip>Details</Tooltip>
      <FeatureFlag title="Feature flag" />
      <button type="button" onClick={() => handleSelect('first')}>Select</button>
    </span>
  );
}
