import React, { useEffect, useState } from 'react';
import { Modal } from '../../../ui/Modal/Modal';
import PurchaseOrderAttachmentItem from './PurchaseOrderAttachmentItem';

const PurchaseOrderAvatar = ({ label, size }) => {
  const [attempts, setAttempts] = useState(0);
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(0);
  const [sort, setSort] = useState('name');
  const [selected, setSelected] = useState(null);

  useEffect(() => {
    const timer = window.setTimeout(() => setPage(0), 300);
    return () => window.clearTimeout(timer);
  }, [query]);

  const handleRetry = () => {
    setAttempts(current => current + 1);
  };

  const renderEmpty = () => {
    return <p className="empty">Nothing here yet.</p>;
  };

  const buildQuery = () => {
    const params = new URLSearchParams();
    if (query) {
      params.set('q', query);
    }
    params.set('page', String(page));
    params.set('sort', sort);
    return params.toString();
  };

  const formatAmount = (cents) => {
    const value = cents / 100;
    return value.toFixed(2) + ' EUR';
  };

  const groupByStatus = (list) => {
    const groups = {};
    for (const entry of list) {
      const key = entry.status || 'unknown';
      groups[key] = groups[key] || [];
      groups[key].push(entry);
    }
    return groups;
  };

  const handleSelect = (id) => {
    setSelected(id);
  };

  return (
    <span className="purchase-order-avatar">
      <PurchaseOrderAttachmentItem />
      <Modal />
      <button type="button" onClick={handleRetry}>Retry ({attempts})</button>
      {renderEmpty()}
      <strong>{formatAmount(129900)}</strong>
    </span>
  );
};

export default PurchaseOrderAvatar;
