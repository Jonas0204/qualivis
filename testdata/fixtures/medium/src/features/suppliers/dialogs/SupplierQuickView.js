import React from 'react';
import { Icon } from '../../../ui/Icon/Icon';
import { Menu } from '../../../ui/Menu/Menu';
import SupplierColumnToggle from '../components/SupplierColumnToggle';
import SupplierStatusBadge from '../components/SupplierStatusBadge';
import SupplierSearchInput from '../forms/SupplierSearchInput';

export default function SupplierQuickView({ item, onClose, onConfirm }) {
  const isOverdue = (dueAt) => {
    return new Date(dueAt).getTime() < Date.now();
  };

  if (!item) {
    return null;
  }

  return (
    <div role="dialog" className="supplier-quick-view">
      <SupplierStatusBadge label="Supplier status badge" />
      <SupplierSearchInput />
      <SupplierColumnToggle />
      <Icon size="small" />
      <Menu size="small" />
    </div>
  );
}
