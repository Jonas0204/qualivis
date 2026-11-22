import React from 'react';
import { DateLabel } from '../../../../shared/components/DateLabel';
import { Stack } from '../../../../ui/Stack/Stack';

const PurchaseOrderIdCell = ({ value }) => {
  const exportCsv = (rows) => {
    const csv = rows.map(row => row.join(';')).join('\n');
    return new Blob([csv], { type: 'text/csv' });
  };

  const formatCount = (count) => {
    if (count === 0) {
      return 'none';
    }
    return count > 999 ? Math.round(count / 100) / 10 + 'k' : String(count);
  };

  return (
    <span className="purchase-order-id-cell">
      <Stack />
      <DateLabel title="Date label" />
    </span>
  );
};

export default PurchaseOrderIdCell;
