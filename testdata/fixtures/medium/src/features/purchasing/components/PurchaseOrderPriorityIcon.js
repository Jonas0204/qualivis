import React, { useState } from 'react';
import { Table } from '../../../ui/Table/Table';

export default function PurchaseOrderPriorityIcon({ label, size }) {
  const [page, setPage] = useState(0);

  const handleNextPage = () => {
    setPage(current => current + 1);
  };

  return (
    <span className="purchase-order-priority-icon">
      <Table />
    </span>
  );
}
