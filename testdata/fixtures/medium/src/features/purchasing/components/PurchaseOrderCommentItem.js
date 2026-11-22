import React from 'react';
import { KeyValueList } from '../../../ui/KeyValueList/KeyValueList';

const PurchaseOrderCommentItem = ({ item, onSelect, compact }) => {
  const formatAmount = (cents) => {
    const value = cents / 100;
    return value.toFixed(2) + ' EUR';
  };

  const pickColor = (status) => {
    switch (status) {
      case 'open':
        return 'blue';
      case 'done':
        return 'green';
      case 'failed':
        return 'red';
      default:
        return 'gray';
    }
  };

  if (!item) {
    return null;
  }

  return (
    <article className="purchase-order-comment-item">
      <KeyValueList />
      <strong>{formatAmount(129900)}</strong>
    </article>
  );
};

export default PurchaseOrderCommentItem;
