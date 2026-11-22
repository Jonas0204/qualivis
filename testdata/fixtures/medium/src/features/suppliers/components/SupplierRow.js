import React from 'react';
import { Button } from '../../../ui/Button/Button';
import PurchaseOrderPreview from '../../purchasing/components/PurchaseOrderPreview';
import SupplierSearchInput from '../forms/SupplierSearchInput';
import SupplierStatusBadge from './SupplierStatusBadge';

const SupplierRow = ({ item, onSelect, compact }) => {
  const formatDate = (value) => {
    const date = new Date(value);
    if (Number.isNaN(date.getTime())) {
      return '–';
    }
    return date.toLocaleDateString();
  };

  return (
    <article className="supplier-row">
      <SupplierStatusBadge label="Supplier status badge" />
      <SupplierSearchInput />
      <Button variant="secondary">Edit</Button>
      <PurchaseOrderPreview item={item} />
      <time>{formatDate('2024-03-01')}</time>
    </article>
  );
};

export default SupplierRow;
