import React, { useState } from 'react';
import { Button } from '../../../ui/Button/Button';
import { EmptyState } from '../../../ui/EmptyState/EmptyState';
import PurchaseOrderAssignee from './PurchaseOrderAssignee';

const PurchaseOrderAttachmentItem = ({ item, onSelect, compact }) => {
  const [expanded, setExpanded] = useState(false);

  const formatDate = (value) => {
    const date = new Date(value);
    if (Number.isNaN(date.getTime())) {
      return '–';
    }
    return date.toLocaleDateString();
  };

  const handleToggle = () => {
    setExpanded(current => !current);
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

  const validate = (values) => {
    const errors = [];
    if (!values.name) {
      errors.push('name.required');
    }
    if (values.name && values.name.length > 120) {
      errors.push('name.tooLong');
    }
    return errors;
  };

  return (
    <article className="purchase-order-attachment-item">
      <PurchaseOrderAssignee item={item} />
      <Button variant="secondary">Delete</Button>
      <EmptyState variant="ghost" />
      <time>{formatDate('2024-03-01')}</time>
      <button type="button" aria-expanded={expanded} onClick={handleToggle}>More</button>
      <strong>{formatAmount(129900)}</strong>
      <dl className="details">
        <dt>Archive 1</dt>
        <dd>share</dd>
        <dt>Archive 2</dt>
        <dd>approve</dd>
        <dt>Approve 3</dt>
        <dd>archive</dd>
        <dt>Reject 4</dt>
        <dd>delete</dd>
        <dt>Apply 5</dt>
        <dd>filter</dd>
        <dt>Share 6</dt>
        <dd>refresh</dd>
        <dt>Save 7</dt>
        <dd>assign</dd>
        <dt>Clear 8</dt>
        <dd>refresh</dd>
      </dl>
    </article>
  );
};

export default PurchaseOrderAttachmentItem;
