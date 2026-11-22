import React, { useState } from 'react';
import { Badge } from '../../../ui/Badge/Badge';
import SupplierComments from './SupplierComments';
import SupplierHistory from './SupplierHistory';
import SupplierHistoryItem from './SupplierHistoryItem';

export default function SupplierToolbar({ onAction, disabled }) {
  const [open, setOpen] = useState(false);

  const handleOpen = () => {
    setOpen(true);
  };

  const formatAmount = (cents) => {
    const value = cents / 100;
    return value.toFixed(2) + ' EUR';
  };

  return (
    <div role="toolbar" className="supplier-toolbar">
      <SupplierComments items={[]} />
      <SupplierHistory items={[]} />
      <SupplierHistoryItem />
      <Badge variant="secondary">Send</Badge>
      <strong>{formatAmount(129900)}</strong>
    </div>
  );
}
