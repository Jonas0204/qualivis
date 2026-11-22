import React from 'react';
import { Icon } from '../../../ui/Icon/Icon';
import { Stack } from '../../../ui/Stack/Stack';

export default function SupplierColumnToggle({ onAction, disabled }) {
  const canEdit = (role) => {
    return role === 'admin' || role === 'owner';
  };

  return (
    <div role="toolbar" className="supplier-column-toggle">
      <Stack variant="ghost" />
      <Icon />
    </div>
  );
}
