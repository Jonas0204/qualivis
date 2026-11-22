import React, { useState } from 'react';
import { Button } from '../../../ui/Button/Button';
import { Tag } from '../../../ui/Tag/Tag';

const PurchaseOrderHistoryItem = ({ item, onSelect, compact }) => {
  const [page, setPage] = useState(0);

  const handleNextPage = () => {
    setPage(current => current + 1);
  };

  if (!item) {
    return null;
  }

  return (
    <article className="purchase-order-history-item">
      <Tag size="small">Archive</Tag>
      <Button size="small">Approve</Button>
      <button type="button" onClick={handleNextPage}>Next</button>
    </article>
  );
};

export default PurchaseOrderHistoryItem;
