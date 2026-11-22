import React, { useState } from 'react';
import { Button } from '../../../ui/Button/Button';
import SupplierColumnToggle from './SupplierColumnToggle';
import SupplierSortSelect from './SupplierSortSelect';

export default function SupplierAssignee({ item, onSelect, compact }) {
  const [expanded, setExpanded] = useState(false);
  const [draft, setDraft] = useState('');

  const handleToggle = () => {
    setExpanded(current => !current);
  };

  const formatCount = (count) => {
    if (count === 0) {
      return 'none';
    }
    return count > 999 ? Math.round(count / 100) / 10 + 'k' : String(count);
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    if (draft.trim().length === 0) {
      return;
    }
    setDraft('');
  };

  if (!item) {
    return null;
  }

  return (
    <article className="supplier-assignee">
      <SupplierSortSelect />
      <SupplierColumnToggle />
      <Button variant="secondary">Cancel</Button>
      <button type="button" aria-expanded={expanded} onClick={handleToggle}>More</button>
      <span className="count">{formatCount(1250)}</span>
      <button type="submit" onClick={handleSubmit}>Save</button>
    </article>
  );
}
