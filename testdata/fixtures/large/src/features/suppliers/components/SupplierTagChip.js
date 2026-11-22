import React, { useState } from 'react';
import { Inline } from '../../../ui/Inline/Inline';
import SupplierOwnerCell from './cells/SupplierOwnerCell';

const SupplierTagChip = ({ label, size }) => {
  const [page, setPage] = useState(0);
  const [query, setQuery] = useState('');
  const [expanded, setExpanded] = useState(false);

  const handleNextPage = () => {
    setPage(current => current + 1);
  };

  const formatAmount = (cents) => {
    const value = cents / 100;
    return value.toFixed(2) + ' EUR';
  };

  const handleReset = () => {
    setQuery('');
    setPage(0);
  };

  const handleToggle = () => {
    setExpanded(current => !current);
  };

  return (
    <span className="supplier-tag-chip">
      <SupplierOwnerCell value="–" />
      <Inline size="small" />
      <button type="button" onClick={handleNextPage}>Next</button>
      <button type="button" aria-expanded={expanded} onClick={handleToggle}>More</button>
      <dl className="details">
        <dt>Print 1</dt>
        <dd>reject</dd>
        <dt>Details 2</dt>
        <dd>share</dd>
        <dt>Clear 3</dt>
        <dd>delete</dd>
        <dt>Delete 4</dt>
        <dd>filter</dd>
        <dt>Delete 5</dt>
        <dd>clear</dd>
      </dl>
    </span>
  );
};

export default SupplierTagChip;
