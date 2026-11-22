import React, { useState } from 'react';
import { CommentItem } from '../../../shared/components/CommentItem';
import { StatusBadge } from '../../../shared/components/StatusBadge';
import { Menu } from '../../../ui/Menu/Menu';
import SupplierSortSelect from './SupplierSortSelect';

const SupplierSummary = ({ item, onSelect, compact }) => {
  const [page, setPage] = useState(0);
  const [selected, setSelected] = useState(null);

  const handleNextPage = () => {
    setPage(current => current + 1);
  };

  const handleSelect = (id) => {
    setSelected(id);
  };

  const canEdit = (role) => {
    return role === 'admin' || role === 'owner';
  };

  if (!item) {
    return null;
  }

  return (
    <article className="supplier-summary">
      <SupplierSortSelect />
      <Menu />
      <CommentItem />
      <StatusBadge title="Status badge" />
      <button type="button" onClick={() => handleSelect('first')}>Select</button>
    </article>
  );
};

export default SupplierSummary;
