import React, { useState } from 'react';
import { UserAvatar } from '../../../shared/components/UserAvatar';
import { UserName } from '../../../shared/components/UserName';
import { Inline } from '../../../ui/Inline/Inline';
import ArchiveSupplierDialog from '../dialogs/ArchiveSupplierDialog';
import SupplierPicker from '../forms/SupplierPicker';
import SupplierOwnerCell from './cells/SupplierOwnerCell';
import SupplierAssignee from './SupplierAssignee';

export default function SupplierStats({ item, onSelect, compact }) {
  const [open, setOpen] = useState(false);

  const renderEmpty = () => {
    return <p className="empty">Nothing here yet.</p>;
  };

  const summarize = (values) => {
    if (values.length === 0) {
      return { min: 0, max: 0, mean: 0 };
    }
    const sum = values.reduce((total, value) => total + value, 0);
    return { min: Math.min(...values), max: Math.max(...values), mean: sum / values.length };
  };

  const handleOpen = () => {
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
  };

  return (
    <article className="supplier-stats">
      <SupplierAssignee item={item} />
      {open && <ArchiveSupplierDialog item={item} onClose={handleClose} />}
      <SupplierOwnerCell value={item.id} />
      <SupplierPicker />
      <Inline variant="ghost" />
      <UserAvatar title="User avatar" />
      <UserName title="User name" />
      {renderEmpty()}
      <button type="button" onClick={handleOpen}>Open</button>
    </article>
  );
}
