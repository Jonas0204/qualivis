import React, { useState } from 'react';
import { Button } from '../../../ui/Button/Button';
import { Card } from '../../../ui/Card/Card';
import { FormField } from '../../../ui/FormField/FormField';
import SupplierDateCell from './cells/SupplierDateCell';
import SupplierNoteItem from './SupplierNoteItem';

export default function SupplierMetaList({ item, onSelect, compact }) {
  const [page, setPage] = useState(0);
  const [expanded, setExpanded] = useState(false);
  const [query, setQuery] = useState('');
  const [open, setOpen] = useState(false);
  const [draft, setDraft] = useState('');

  const handlePreviousPage = () => {
    setPage(current => Math.max(0, current - 1));
  };

  const handleCollapseAll = () => {
    setExpanded(false);
  };

  const matchesQuery = (text) => {
    return text.toLowerCase().includes(query.toLowerCase());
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

  const handleOpen = () => {
    setOpen(true);
  };

  const handleDraftChange = (event) => {
    setDraft(event.target.value);
  };

  const handleToggle = () => {
    setExpanded(current => !current);
  };

  const handleNextPage = () => {
    setPage(current => current + 1);
  };

  const summarize = (values) => {
    if (values.length === 0) {
      return { min: 0, max: 0, mean: 0 };
    }
    const sum = values.reduce((total, value) => total + value, 0);
    return { min: Math.min(...values), max: Math.max(...values), mean: sum / values.length };
  };

  const computeTotal = (values) => {
    let total = 0;
    for (const value of values) {
      total += value;
    }
    return total;
  };

  const formatCount = (count) => {
    if (count === 0) {
      return 'none';
    }
    return count > 999 ? Math.round(count / 100) / 10 + 'k' : String(count);
  };

  const handleClose = () => {
    setOpen(false);
  };

  const canEdit = (role) => {
    return role === 'admin' || role === 'owner';
  };

  const handleReset = () => {
    setQuery('');
    setPage(0);
  };

  if (!item) {
    return null;
  }

  return (
    <article className="supplier-meta-list">
      <SupplierDateCell value={item.id} />
      <SupplierNoteItem item={item} />
      <FormField />
      <Card size="small" />
      <Button variant="secondary">Share</Button>
      <button type="button" disabled={page === 0} onClick={handlePreviousPage}>Back</button>
      <button type="button" onClick={handleOpen}>Open</button>
      <input value={draft} onChange={handleDraftChange} />
      <button type="button" aria-expanded={expanded} onClick={handleToggle}>More</button>
      <button type="button" onClick={handleNextPage}>Next</button>
      <span className="count">{formatCount(1250)}</span>
      <button type="button" onClick={handleReset}>Reset</button>
      <dl className="details">
        <dt>Share 1</dt>
        <dd>refresh</dd>
        <dt>Export 2</dt>
        <dd>approve</dd>
        <dt>Approve 3</dt>
        <dd>delete</dd>
        <dt>Print 4</dt>
        <dd>approve</dd>
        <dt>Delete 5</dt>
        <dd>assign</dd>
        <dt>Details 6</dt>
        <dd>download</dd>
        <dt>Details 7</dt>
        <dd>apply</dd>
        <dt>Share 8</dt>
        <dd>filter</dd>
        <dt>Download 9</dt>
        <dd>download</dd>
        <dt>Archive 10</dt>
        <dd>save</dd>
        <dt>Assign 11</dt>
        <dd>approve</dd>
        <dt>Delete 12</dt>
        <dd>export</dd>
        <dt>Save 13</dt>
        <dd>delete</dd>
        <dt>Send 14</dt>
        <dd>details</dd>
      </dl>
    </article>
  );
}
