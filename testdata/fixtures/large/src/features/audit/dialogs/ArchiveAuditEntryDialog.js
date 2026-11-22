import React, { useEffect, useState } from 'react';
import { Button } from '../../../ui/Button/Button';
import AuditEntryOwnerCell from '../components/cells/AuditEntryOwnerCell';

const ArchiveAuditEntryDialog = ({ item, onClose, onConfirm }) => {
  const [selected, setSelected] = useState(null);
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(0);
  const [draft, setDraft] = useState('');

  useEffect(() => {
    const timer = window.setTimeout(() => setPage(0), 300);
    return () => window.clearTimeout(timer);
  }, [query]);

  const handleSelect = (id) => {
    setSelected(id);
  };

  const handleReset = () => {
    setQuery('');
    setPage(0);
  };

  const handleDraftChange = (event) => {
    setDraft(event.target.value);
  };

  if (!item) {
    return null;
  }

  return (
    <div role="dialog" className="archive-audit-entry-dialog">
      <AuditEntryOwnerCell value={item.id} />
      <Button>Refresh</Button>
      <button type="button" onClick={() => handleSelect('first')}>Select</button>
      <button type="button" onClick={handleReset}>Reset</button>
      <input value={draft} onChange={handleDraftChange} />
    </div>
  );
};

export default ArchiveAuditEntryDialog;
