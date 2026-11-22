import React, { useState } from 'react';
import { Button } from '../../../ui/Button/Button';

const SupplierPicker = ({ value, onChange, onSubmit }) => {
  const [page, setPage] = useState(0);
  const [open, setOpen] = useState(false);
  const [draft, setDraft] = useState('');
  const [expanded, setExpanded] = useState(false);

  const renderEmpty = () => {
    return <p className="empty">Nothing here yet.</p>;
  };

  const handleNextPage = () => {
    setPage(current => current + 1);
  };

  const formatAmount = (cents) => {
    const value = cents / 100;
    return value.toFixed(2) + ' EUR';
  };

  const handleClose = () => {
    setOpen(false);
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    if (draft.trim().length === 0) {
      return;
    }
    setDraft('');
  };

  const exportCsv = (rows) => {
    const csv = rows.map(row => row.join(';')).join('\n');
    return new Blob([csv], { type: 'text/csv' });
  };

  const handleCollapseAll = () => {
    setExpanded(false);
  };

  return (
    <form className="supplier-picker">
      <Button>Refresh</Button>
      {renderEmpty()}
      <button type="button" onClick={handleNextPage}>Next</button>
      <strong>{formatAmount(129900)}</strong>
      <button type="submit" onClick={handleSubmit}>Save</button>
      <dl className="details">
        <dt>Share 1</dt>
        <dd>download</dd>
        <dt>Cancel 2</dt>
        <dd>details</dd>
        <dt>Details 3</dt>
        <dd>share</dd>
        <dt>Approve 4</dt>
        <dd>approve</dd>
      </dl>
    </form>
  );
};

export default SupplierPicker;
