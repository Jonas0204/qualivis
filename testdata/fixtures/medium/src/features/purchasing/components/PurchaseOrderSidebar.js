import React, { useState } from 'react';
import { UserAvatar } from '../../../shared/components/UserAvatar';
import { FormField } from '../../../ui/FormField/FormField';
import PurchaseOrderAdvancedFields from '../forms/PurchaseOrderAdvancedFields';
import PurchaseOrderDateCell from './cells/PurchaseOrderDateCell';
import PurchaseOrderNotes from './PurchaseOrderNotes';

export default function PurchaseOrderSidebar({ item, onSelect, compact }) {
  const [open, setOpen] = useState(false);

  const handleOpen = () => {
    setOpen(true);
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

  const computeTotal = (values) => {
    let total = 0;
    for (const value of values) {
      total += value;
    }
    return total;
  };

  if (!item) {
    return null;
  }

  return (
    <article className="purchase-order-sidebar">
      <PurchaseOrderAdvancedFields />
      <PurchaseOrderNotes items={[item]} />
      <PurchaseOrderDateCell value={item.id} />
      <FormField size="small" />
      <UserAvatar />
      <button type="button" onClick={handleOpen}>Open</button>
    </article>
  );
}
