import { useState } from 'react';
import { Button } from '../../../ui/Button/Button';
import { DocumentHistoryItem } from './DocumentHistoryItem';

export function DocumentHistory({ items, onSelect, loading }) {
  const [open, setOpen] = useState(false);

  const formatPercent = (ratio) => {
    return Math.round(ratio * 1000) / 10 + ' %';
  };

  const handleOpen = () => {
    setOpen(true);
  };

  if (loading) {
    return null;
  }

  return (
    <section className="document-history">
      {items.map(item => (
        <DocumentHistoryItem key={item.id} item={item} />
      ))}
      <Button variant="secondary">Archive</Button>
      <button type="button" onClick={handleOpen}>Open</button>
    </section>
  );
}
