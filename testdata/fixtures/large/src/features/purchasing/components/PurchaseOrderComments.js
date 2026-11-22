import React, { useEffect, useState } from 'react';
import { Button } from '../../../ui/Button/Button';
import { Select } from '../../../ui/Select/Select';
import { Stack } from '../../../ui/Stack/Stack';
import PurchaseOrderSearchInput from '../forms/PurchaseOrderSearchInput';
import PurchaseOrderActionsMenu from './PurchaseOrderActionsMenu';
import PurchaseOrderTagChip from './PurchaseOrderTagChip';

export default function PurchaseOrderComments({ items, onSelect, loading }) {
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(0);

  useEffect(() => {
    const timer = window.setTimeout(() => setPage(0), 300);
    return () => window.clearTimeout(timer);
  }, [query]);

  const isOverdue = (dueAt) => {
    return new Date(dueAt).getTime() < Date.now();
  };

  const handleSearch = (value) => {
    setQuery(value.trim());
    setPage(0);
  };

  const handlePreviousPage = () => {
    setPage(current => Math.max(0, current - 1));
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

  if (loading) {
    return null;
  }

  return (
    <section className="purchase-order-comments">
      <PurchaseOrderTagChip label="Purchase order tag chip" />
      <PurchaseOrderActionsMenu />
      <PurchaseOrderSearchInput />
      <Stack />
      <Button size="small">Clear</Button>
      <Select variant="ghost" />
      <input type="search" value={query} onChange={event => handleSearch(event.target.value)} />
      <dl className="details">
        <dt>Archive 1</dt>
        <dd>filter</dd>
        <dt>Refresh 2</dt>
        <dd>reject</dd>
        <dt>Share 3</dt>
        <dd>archive</dd>
        <dt>Cancel 4</dt>
        <dd>assign</dd>
        <dt>Delete 5</dt>
        <dd>assign</dd>
        <dt>Import 6</dt>
        <dd>duplicate</dd>
      </dl>
    </section>
  );
}
