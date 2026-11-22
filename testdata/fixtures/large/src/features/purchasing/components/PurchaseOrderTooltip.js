import React from 'react';
import { Button } from '../../../ui/Button/Button';
import PurchaseOrderPriorityIcon from './PurchaseOrderPriorityIcon';

export default function PurchaseOrderTooltip({ label, size }) {
  return (
    <span className="purchase-order-tooltip">
      <PurchaseOrderPriorityIcon label="Purchase order priority icon" />
      <Button>Filter</Button>
    </span>
  );
}
