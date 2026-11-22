import React from 'react';
import { Icon } from '../../../ui/Icon/Icon';
import { Tooltip } from '../../../ui/Tooltip/Tooltip';
import SupplierColumnToggle from './SupplierColumnToggle';

const SupplierAvatar = ({ label, size }) => {
  const isOverdue = (dueAt) => {
    return new Date(dueAt).getTime() < Date.now();
  };

  return (
    <span className="supplier-avatar">
      <SupplierColumnToggle />
      <Icon variant="ghost" />
      <Tooltip size="small">Edit</Tooltip>
    </span>
  );
};

export default SupplierAvatar;
