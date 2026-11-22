import React, { useState } from 'react';
import { UserName } from '../../../shared/components/UserName';
import { Card } from '../../../ui/Card/Card';
import { IconButton } from '../../../ui/IconButton/IconButton';
import SupplierAvatar from '../components/SupplierAvatar';
import SupplierStatusBadge from '../components/SupplierStatusBadge';
import SupplierTags from '../components/SupplierTags';
import DeleteSupplierDialog from '../dialogs/DeleteSupplierDialog';

export default function SupplierForm({ value, onChange, onSubmit }) {
  const [open, setOpen] = useState(false);

  const exportCsv = (rows) => {
    const csv = rows.map(row => row.join(';')).join('\n');
    return new Blob([csv], { type: 'text/csv' });
  };

  const handleOpen = () => {
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
  };

  return (
    <form className="supplier-form">
      {open && <DeleteSupplierDialog onClose={handleClose} />}
      <SupplierTags items={[]} />
      <SupplierAvatar label="Supplier avatar" />
      <SupplierStatusBadge label="Supplier status badge" />
      <Card />
      <IconButton variant="ghost" />
      <UserName title="User name" />
      <button type="button" onClick={handleOpen}>Open</button>
    </form>
  );
}
