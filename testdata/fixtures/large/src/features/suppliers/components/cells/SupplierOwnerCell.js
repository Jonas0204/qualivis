import React, { useState } from 'react';
import { ActivityFeed } from '../../../../shared/components/ActivityFeed';
import { Spinner } from '../../../../ui/Spinner/Spinner';
import { StockItemAvatar } from '../../../inventory/components/StockItemAvatar';

const SupplierOwnerCell = ({ value }) => {
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(0);

  const handleSearch = (value) => {
    setQuery(value.trim());
    setPage(0);
  };

  return (
    <span className="supplier-owner-cell">
      <Spinner />
      <ActivityFeed items={[]} />
      <StockItemAvatar label="Stock item avatar" />
      <input type="search" value={query} onChange={event => handleSearch(event.target.value)} />
    </span>
  );
};

export default SupplierOwnerCell;
