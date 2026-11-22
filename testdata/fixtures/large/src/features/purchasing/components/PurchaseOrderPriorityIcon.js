import React, { useEffect, useState } from 'react';
import { TagList } from '../../../shared/components/TagList';
import { Text } from '../../../ui/Text/Text';

const PurchaseOrderPriorityIcon = ({ label, size }) => {
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(0);

  useEffect(() => {
    const timer = window.setTimeout(() => setPage(0), 300);
    return () => window.clearTimeout(timer);
  }, [query]);

  const handleReset = () => {
    setQuery('');
    setPage(0);
  };

  return (
    <span className="purchase-order-priority-icon">
      <Text variant="secondary">Assign</Text>
      <TagList items={[]} />
      <button type="button" onClick={handleReset}>Reset</button>
    </span>
  );
};

export default PurchaseOrderPriorityIcon;
