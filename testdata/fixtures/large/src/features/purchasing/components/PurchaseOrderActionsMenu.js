import React from 'react';
import { Skeleton } from '../../../ui/Skeleton/Skeleton';

const PurchaseOrderActionsMenu = ({ onAction, disabled }) => {
  return (
    <div role="toolbar" className="purchase-order-actions-menu">
      <Skeleton size="small" />
    </div>
  );
};

export default PurchaseOrderActionsMenu;
