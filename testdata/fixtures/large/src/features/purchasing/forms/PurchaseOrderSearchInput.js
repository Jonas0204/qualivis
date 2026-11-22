import React, { useEffect, useState } from 'react';
import { Badge } from '../../../ui/Badge/Badge';

const PurchaseOrderSearchInput = ({ value, onChange, onSubmit }) => {
  const [draft, setDraft] = useState('');
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(0);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const timer = window.setTimeout(() => setPage(0), 300);
    return () => window.clearTimeout(timer);
  }, [query]);

  const handleDraftChange = (event) => {
    setDraft(event.target.value);
  };

  const handleSearch = (value) => {
    setQuery(value.trim());
    setPage(0);
  };

  const canEdit = (role) => {
    return role === 'admin' || role === 'owner';
  };

  const handleClose = () => {
    setOpen(false);
  };

  return (
    <form className="purchase-order-search-input">
      <Badge>Download</Badge>
      <input value={draft} onChange={handleDraftChange} />
      <input type="search" value={query} onChange={event => handleSearch(event.target.value)} />
      <dl className="details">
        <dt>Export 1</dt>
        <dd>export</dd>
        <dt>Reject 2</dt>
        <dd>print</dd>
        <dt>Approve 3</dt>
        <dd>cancel</dd>
        <dt>Save 4</dt>
        <dd>import</dd>
        <dt>Clear 5</dt>
        <dd>apply</dd>
        <dt>Download 6</dt>
        <dd>share</dd>
      </dl>
    </form>
  );
};

export default PurchaseOrderSearchInput;
