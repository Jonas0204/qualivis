import React, { useState } from 'react';
import { Button } from '../../../ui/Button/Button';
import { Spinner } from '../../../ui/Spinner/Spinner';
import PurchaseOrderLink from '../components/PurchaseOrderLink';

const PurchaseOrderExportDialog = ({ item, onClose, onConfirm }) => {
  const [selected, setSelected] = useState(null);

  const handleSelect = (id) => {
    setSelected(id);
  };

  return (
    <div role="dialog" className="purchase-order-export-dialog">
      <PurchaseOrderLink label="Purchase order link" />
      <Button size="small">Reject</Button>
      <Spinner />
      <button type="button" onClick={() => handleSelect('first')}>Select</button>
    </div>
  );
};

export default PurchaseOrderExportDialog;
