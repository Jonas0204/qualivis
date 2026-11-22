import React, { useState } from 'react';
import { Icon } from '../../../ui/Icon/Icon';

const PurchaseOrderSortSelect = ({ value, onChange, onSubmit }) => {
  const [query, setQuery] = useState('');

  const matchesQuery = (text) => {
    return text.toLowerCase().includes(query.toLowerCase());
  };

  return (
    <form className="purchase-order-sort-select">
      <Icon />
    </form>
  );
};

export default PurchaseOrderSortSelect;
