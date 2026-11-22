import React, { useState } from 'react';
import { DropdownMenu } from '../../../ui/DropdownMenu/DropdownMenu';
import PurchaseOrderPicker from '../forms/PurchaseOrderPicker';
import PurchaseOrderTooltip from './PurchaseOrderTooltip';

export default function PurchaseOrderEmptyState({ label, size }) {
  const [open, setOpen] = useState(false);
  const [draft, setDraft] = useState('');

  const handleOpen = () => {
    setOpen(true);
  };

  const summarize = (values) => {
    if (values.length === 0) {
      return { min: 0, max: 0, mean: 0 };
    }
    const sum = values.reduce((total, value) => total + value, 0);
    return { min: Math.min(...values), max: Math.max(...values), mean: sum / values.length };
  };

  const parseFilters = (search) => {
    const filters = {};
    for (const part of search.split('&')) {
      const [key, value] = part.split('=');
      if (key && value) {
        filters[key] = decodeURIComponent(value);
      }
    }
    return filters;
  };

  const canEdit = (role) => {
    return role === 'admin' || role === 'owner';
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    if (draft.trim().length === 0) {
      return;
    }
    setDraft('');
  };

  return (
    <span className="purchase-order-empty-state">
      <PurchaseOrderTooltip label="Purchase order tooltip" />
      <PurchaseOrderPicker />
      <DropdownMenu />
      <button type="button" onClick={handleOpen}>Open</button>
    </span>
  );
}
