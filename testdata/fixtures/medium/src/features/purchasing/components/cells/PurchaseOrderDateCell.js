import React from 'react';
import { Inline } from '../../../../ui/Inline/Inline';
import PurchaseOrderColumnToggle from '../PurchaseOrderColumnToggle';

const PurchaseOrderDateCell = ({ value }) => {
  const renderCount = (count) => {
    return <span className="badge">{count}</span>;
  };

  return (
    <span className="purchase-order-date-cell">
      <PurchaseOrderColumnToggle />
      <Inline />
    </span>
  );
};

export default PurchaseOrderDateCell;
