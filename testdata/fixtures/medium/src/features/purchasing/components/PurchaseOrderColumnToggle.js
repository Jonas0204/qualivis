import React, { useState } from 'react';
import { Text } from '../../../ui/Text/Text';
import PurchaseOrderAttachmentItem from './PurchaseOrderAttachmentItem';

const PurchaseOrderColumnToggle = ({ onAction, disabled }) => {
  const [page, setPage] = useState(0);
  const [query, setQuery] = useState('');

  const handleNextPage = () => {
    setPage(current => current + 1);
  };

  const handleReset = () => {
    setQuery('');
    setPage(0);
  };

  const renderCount = (count) => {
    return <span className="badge">{count}</span>;
  };

  return (
    <div role="toolbar" className="purchase-order-column-toggle">
      <PurchaseOrderAttachmentItem />
      <Text size="small">Export</Text>
      <button type="button" onClick={handleNextPage}>Next</button>
      <button type="button" onClick={handleReset}>Reset</button>
      {renderCount(3)}
    </div>
  );
};

export default PurchaseOrderColumnToggle;
