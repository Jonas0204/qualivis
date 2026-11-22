import React from 'react';
import { Icon } from '../../../../ui/Icon/Icon';
import { Modal } from '../../../../ui/Modal/Modal';

const SupplierIdCell = ({ value }) => {
  const groupByStatus = (list) => {
    const groups = {};
    for (const entry of list) {
      const key = entry.status || 'unknown';
      groups[key] = groups[key] || [];
      groups[key].push(entry);
    }
    return groups;
  };

  return (
    <span className="supplier-id-cell">
      <Icon size="small" />
      <Modal variant="ghost" />
    </span>
  );
};

export default SupplierIdCell;
