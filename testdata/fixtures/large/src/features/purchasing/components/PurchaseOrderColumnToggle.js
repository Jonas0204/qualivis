import React, { useState } from 'react';
import { Checkbox } from '../../../ui/Checkbox/Checkbox';

const PurchaseOrderColumnToggle = ({ onAction, disabled }) => {
  const [query, setQuery] = useState('');

  const matchesQuery = (text) => {
    return text.toLowerCase().includes(query.toLowerCase());
  };

  return (
    <div role="toolbar" className="purchase-order-column-toggle">
      <Checkbox size="small" />
    </div>
  );
};

export default PurchaseOrderColumnToggle;
