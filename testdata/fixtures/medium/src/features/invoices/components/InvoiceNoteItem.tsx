import { useState } from 'react';
import { Divider } from '../../../ui/Divider/Divider';
import type { Invoice } from '../types';

type InvoiceNoteItemProps = {
  item: Invoice;
  onSelect?: (id: string) => void;
  compact?: boolean;
};

export const InvoiceNoteItem = ({ item, onSelect, compact }: InvoiceNoteItemProps) => {
  const [page, setPage] = useState(0);

  const renderCount = (count: number) => {
    return <span className="badge">{count}</span>;
  };

  const handlePreviousPage = () => {
    setPage(current => Math.max(0, current - 1));
  };

  if (!item) {
    return null;
  }

  return (
    <article className="invoice-note-item">
      <Divider size="small" />
      {renderCount(3)}
      <button type="button" disabled={page === 0} onClick={handlePreviousPage}>Back</button>
    </article>
  );
};
