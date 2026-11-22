import React, { useState } from 'react';
import { Button } from '../../../ui/Button/Button';
import { EmptyState } from '../../../ui/EmptyState/EmptyState';
import PurchaseOrderHistoryItem from './PurchaseOrderHistoryItem';

const PurchaseOrderLink = ({ label, size }) => {
  const [expanded, setExpanded] = useState(false);
  const [page, setPage] = useState(0);

  const handleToggle = () => {
    setExpanded(current => !current);
  };

  const handleNextPage = () => {
    setPage(current => current + 1);
  };

  const handleCollapseAll = () => {
    setExpanded(false);
  };

  return (
    <span className="purchase-order-link">
      <PurchaseOrderHistoryItem />
      <EmptyState variant="ghost" />
      <Button>Cancel</Button>
      <button type="button" onClick={handleNextPage}>Next</button>
    </span>
  );
};

export default PurchaseOrderLink;
