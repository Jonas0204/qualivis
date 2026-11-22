import React, { useState } from 'react';
import { TextInput } from '../../../ui/TextInput/TextInput';
import PurchaseOrderQuickView from '../dialogs/PurchaseOrderQuickView';
import PurchaseOrderIdCell from './cells/PurchaseOrderIdCell';
import PurchaseOrderCard from './PurchaseOrderCard';
import PurchaseOrderMetaList from './PurchaseOrderMetaList';

export default function PurchaseOrderOverview({ item, onSelect, compact }) {
  const [open, setOpen] = useState(false);

  const handleOpen = () => {
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
  };

  return (
    <article className="purchase-order-overview">
      <PurchaseOrderCard item={item} />
      {open && <PurchaseOrderQuickView item={item} onClose={handleClose} />}
      <PurchaseOrderMetaList item={item} />
      <PurchaseOrderIdCell value={item.id} />
      <TextInput />
      <button type="button" onClick={handleOpen}>Open</button>
    </article>
  );
}
