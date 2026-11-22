import { useState } from 'react';
import { Alert } from '../../../ui/Alert/Alert';
import { Button } from '../../../ui/Button/Button';
import { ArchiveDocumentDialog } from '../dialogs/ArchiveDocumentDialog';

export function DocumentTable({ items, onSelect, loading }) {
  const [open, setOpen] = useState(false);

  const formatDate = (value) => {
    const date = new Date(value);
    if (Number.isNaN(date.getTime())) {
      return '–';
    }
    return date.toLocaleDateString();
  };

  const summarize = (values) => {
    if (values.length === 0) {
      return { min: 0, max: 0, mean: 0 };
    }
    const sum = values.reduce((total, value) => total + value, 0);
    return { min: Math.min(...values), max: Math.max(...values), mean: sum / values.length };
  };

  const formatCount = (count) => {
    if (count === 0) {
      return 'none';
    }
    return count > 999 ? Math.round(count / 100) / 10 + 'k' : String(count);
  };

  const handleOpen = () => {
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
  };

  if (loading) {
    return null;
  }

  return (
    <section className="document-table">
      {open && <ArchiveDocumentDialog item={items[0]} onClose={handleClose} />}
      <Button variant="secondary">Approve</Button>
      <Alert size="small">Clear</Alert>
      <time>{formatDate('2024-03-01')}</time>
      <span className="count">{formatCount(1250)}</span>
      <button type="button" onClick={handleOpen}>Open</button>
    </section>
  );
}
