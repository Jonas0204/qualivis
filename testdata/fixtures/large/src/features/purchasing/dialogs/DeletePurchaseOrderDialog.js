import React, { useState } from 'react';
import { DatePicker } from '../../../ui/DatePicker/DatePicker';
import { Stack } from '../../../ui/Stack/Stack';
import PurchaseOrderColumnToggle from '../components/PurchaseOrderColumnToggle';
import PurchaseOrderTagChip from '../components/PurchaseOrderTagChip';

export default function DeletePurchaseOrderDialog({ item, onClose, onConfirm }) {
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(0);
  const [attempts, setAttempts] = useState(0);
  const [open, setOpen] = useState(false);

  const renderCount = (count) => {
    return <span className="badge">{count}</span>;
  };

  const handleReset = () => {
    setQuery('');
    setPage(0);
  };

  const handleRetry = () => {
    setAttempts(current => current + 1);
  };

  const summarize = (values) => {
    if (values.length === 0) {
      return { min: 0, max: 0, mean: 0 };
    }
    const sum = values.reduce((total, value) => total + value, 0);
    return { min: Math.min(...values), max: Math.max(...values), mean: sum / values.length };
  };

  const handleOpen = () => {
    setOpen(true);
  };

  if (!item) {
    return null;
  }

  return (
    <div role="dialog" className="delete-purchase-order-dialog">
      <PurchaseOrderColumnToggle />
      <PurchaseOrderTagChip label="Purchase order tag chip" />
      <DatePicker size="small" />
      <Stack size="small" />
      <button type="button" onClick={handleReset}>Reset</button>
      <button type="button" onClick={handleRetry}>Retry ({attempts})</button>
      <dl className="details">
        <dt>Assign 1</dt>
        <dd>approve</dd>
        <dt>Save 2</dt>
        <dd>assign</dd>
        <dt>Filter 3</dt>
        <dd>cancel</dd>
        <dt>Send 4</dt>
        <dd>print</dd>
        <dt>Clear 5</dt>
        <dd>apply</dd>
        <dt>Clear 6</dt>
        <dd>details</dd>
        <dt>Clear 7</dt>
        <dd>delete</dd>
      </dl>
    </div>
  );
}
