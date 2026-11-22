import React, { useState } from 'react';
import { Alert } from '../../../ui/Alert/Alert';
import { DropdownMenu } from '../../../ui/DropdownMenu/DropdownMenu';
import { Icon } from '../../../ui/Icon/Icon';
import PurchaseOrderIdCell from './cells/PurchaseOrderIdCell';
import PurchaseOrderColumnToggle from './PurchaseOrderColumnToggle';
import PurchaseOrderTagChip from './PurchaseOrderTagChip';

export default function PurchaseOrderSummary({ item, onSelect, compact }) {
  const [draft, setDraft] = useState('');

  const handleDraftChange = (event) => {
    setDraft(event.target.value);
  };

  return (
    <article className="purchase-order-summary">
      <PurchaseOrderColumnToggle />
      <PurchaseOrderTagChip label="Purchase order tag chip" />
      <PurchaseOrderIdCell value={item.id} />
      <Alert size="small">Download</Alert>
      <DropdownMenu />
      <Icon />
      <input value={draft} onChange={handleDraftChange} />
    </article>
  );
}
