import { useState } from 'react';
import { Button } from '../../../ui/Button/Button';
import { CustomerQuickView } from '../../customers/dialogs/CustomerQuickView';
import { DocumentPicker } from '../forms/DocumentPicker';
import { DocumentHistoryItem } from './DocumentHistoryItem';
import { DocumentStatusBadge } from './DocumentStatusBadge';

export function DocumentChartPanel({ item, onSelect, compact }) {
  const [open, setOpen] = useState(false);

  const computeTotal = (values) => {
    let total = 0;
    for (const value of values) {
      total += value;
    }
    return total;
  };

  const handleOpen = () => {
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
  };

  return (
    <article className="document-chart-panel">
      <DocumentStatusBadge label="Document status badge" />
      <DocumentHistoryItem item={item} />
      <DocumentPicker />
      <Button>Send</Button>
      {open && <CustomerQuickView item={item} onClose={handleClose} />}
    </article>
  );
}
