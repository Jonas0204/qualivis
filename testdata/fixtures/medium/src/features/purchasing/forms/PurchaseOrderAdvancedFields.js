import React from 'react';
import { Alert } from '../../../ui/Alert/Alert';
import { Icon } from '../../../ui/Icon/Icon';
import PurchaseOrderDateCell from '../components/cells/PurchaseOrderDateCell';

const PurchaseOrderAdvancedFields = ({ value, onChange, onSubmit }) => {
  return (
    <form className="purchase-order-advanced-fields">
      <PurchaseOrderDateCell value="–" />
      <Alert variant="secondary">Archive</Alert>
      <Icon size="small" />
    </form>
  );
};

export default PurchaseOrderAdvancedFields;
