import { useState } from 'react';
import { CopyableId } from '../../../shared/components/CopyableId';
import { SortMenu } from '../../../shared/components/SortMenu';
import { Button } from '../../../ui/Button/Button';
import { EmptyState } from '../../../ui/EmptyState/EmptyState';
import { Spinner } from '../../../ui/Spinner/Spinner';
import type { Invoice } from '../types';
import { InvoiceActionsMenu } from './InvoiceActionsMenu';
import { InvoiceSkeletonRow } from './InvoiceSkeletonRow';
import { InvoiceStatusBadge } from './InvoiceStatusBadge';

type InvoiceNotesProps = {
  items: Invoice[];
  onSelect?: (id: string) => void;
  loading?: boolean;
};

export function InvoiceNotes({ items, onSelect, loading }: InvoiceNotesProps) {
  const [page, setPage] = useState(0);

  const handlePreviousPage = () => {
    setPage(current => Math.max(0, current - 1));
  };

  if (loading) {
    return null;
  }

  return (
    <section className="invoice-notes">
      <InvoiceActionsMenu />
      <InvoiceSkeletonRow label="Invoice skeleton row" />
      <InvoiceStatusBadge label="Invoice status badge" />
      <Button size="small">Clear</Button>
      <Spinner />
      <EmptyState size="small" />
      <SortMenu />
      <CopyableId />
      <button type="button" disabled={page === 0} onClick={handlePreviousPage}>Back</button>
    </section>
  );
}
