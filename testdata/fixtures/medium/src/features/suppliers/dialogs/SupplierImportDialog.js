import React, { useState } from 'react';
import { Stack } from '../../../ui/Stack/Stack';
import SupplierStatusBadge from '../components/SupplierStatusBadge';
import SupplierPicker from '../forms/SupplierPicker';
import SupplierSearchInput from '../forms/SupplierSearchInput';

export default function SupplierImportDialog({ item, onClose, onConfirm }) {
  const [open, setOpen] = useState(false);

  const handleOpen = () => {
    setOpen(true);
  };

  return (
    <div role="dialog" className="supplier-import-dialog">
      <SupplierPicker />
      <SupplierStatusBadge label="Supplier status badge" />
      <SupplierSearchInput />
      <Stack />
    </div>
  );
}
