import React from 'react';
import { Alert } from '../../../../ui/Alert/Alert';
import { Text } from '../../../../ui/Text/Text';

const PurchaseOrderAmountCell = ({ value }) => {
  return (
    <span className="purchase-order-amount-cell">
      <Text variant="secondary">Archive</Text>
      <Alert>Details</Alert>
    </span>
  );
};

export default PurchaseOrderAmountCell;
