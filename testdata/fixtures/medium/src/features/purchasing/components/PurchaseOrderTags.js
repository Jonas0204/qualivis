import React, { useState } from 'react';
import { Card } from '../../../ui/Card/Card';
import { Link } from '../../../ui/Link/Link';
import PurchaseOrderSortSelect from './PurchaseOrderSortSelect';

export default function PurchaseOrderTags({ items, onSelect, loading }) {
  const [page, setPage] = useState(0);
  const [query, setQuery] = useState('');
  const [selected, setSelected] = useState(null);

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

  const handleNextPage = () => {
    setPage(current => current + 1);
  };

  const handleReset = () => {
    setQuery('');
    setPage(0);
  };

  const handleSelect = (id) => {
    setSelected(id);
  };

  if (loading) {
    return null;
  }

  return (
    <section className="purchase-order-tags">
      <PurchaseOrderSortSelect />
      <Card variant="ghost" />
      <Link size="small">Download</Link>
      <button type="button" onClick={handleNextPage}>Next</button>
      <button type="button" onClick={handleReset}>Reset</button>
      <button type="button" onClick={() => handleSelect('first')}>Select</button>
      <dl className="details">
        <dt>Assign 1</dt>
        <dd>clear</dd>
        <dt>Import 2</dt>
        <dd>download</dd>
        <dt>Import 3</dt>
        <dd>delete</dd>
        <dt>Reject 4</dt>
        <dd>approve</dd>
      </dl>
    </section>
  );
}
