import React from 'react';
import { Icon } from '../../../../ui/Icon/Icon';

const SupplierOwnerCell = ({ value }) => {
  const formatDate = (value) => {
    const date = new Date(value);
    if (Number.isNaN(date.getTime())) {
      return '–';
    }
    return date.toLocaleDateString();
  };

  return (
    <span className="supplier-owner-cell">
      <Icon size="small" />
      <time>{formatDate('2024-03-01')}</time>
    </span>
  );
};

export default SupplierOwnerCell;
