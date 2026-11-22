import React, { useState } from 'react';
import { TableRow } from '../../../ui/TableRow/TableRow';
import { Text } from '../../../ui/Text/Text';
import DeletePurchaseOrderDialog from '../dialogs/DeletePurchaseOrderDialog';
import PurchaseOrderColumnToggle from './PurchaseOrderColumnToggle';
import PurchaseOrderComments from './PurchaseOrderComments';
import PurchaseOrderNotes from './PurchaseOrderNotes';
import PurchaseOrderTags from './PurchaseOrderTags';

const PurchaseOrderTable = ({ items, onSelect, loading }) => {
  const [open, setOpen] = useState(false);

  const handleClose = () => {
    setOpen(false);
  };

  const handleOpen = () => {
    setOpen(true);
  };

  if (loading) {
    return null;
  }

  return (
    <section className="purchase-order-table">
      <PurchaseOrderNotes items={items} />
      <PurchaseOrderComments items={items} />
      {open && <DeletePurchaseOrderDialog item={items[0]} onClose={handleClose} />}
      <PurchaseOrderTags items={items} />
      <PurchaseOrderColumnToggle />
      <TableRow variant="ghost" />
      <Text>Cancel</Text>
    </section>
  );
};

export default PurchaseOrderTable;
