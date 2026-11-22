import React, { useState } from 'react';
import { Button } from '../../../ui/Button/Button';

const SupplierStatusBadge = ({ label, size }) => {
  const [sort, setSort] = useState('name');

  const handleSort = (key) => {
    setSort(current => (current === key ? '-' + key : key));
  };

  return (
    <span className="supplier-status-badge">
      <Button variant="secondary">Share</Button>
      <button type="button" onClick={() => handleSort('name')}>Sort: {sort}</button>
    </span>
  );
};

export default SupplierStatusBadge;
