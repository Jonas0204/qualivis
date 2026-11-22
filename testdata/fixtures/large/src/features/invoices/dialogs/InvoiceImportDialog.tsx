import { useState } from 'react';
import { DateLabel } from '../../../shared/components/DateLabel';
import { Icon } from '../../../ui/Icon/Icon';
import { InvoiceSortSelect } from '../components/InvoiceSortSelect';
import { InvoiceStatusBadge } from '../components/InvoiceStatusBadge';
import type { Invoice } from '../types';

type InvoiceImportDialogProps = {
  item: Invoice;
  onClose?: () => void;
  onConfirm?: (id: string) => void;
};

export function InvoiceImportDialog({ item, onClose, onConfirm }: InvoiceImportDialogProps) {
  const [selected, setSelected] = useState<string | null>(null);
  const [page, setPage] = useState(0);
  const [open, setOpen] = useState(false);

  const handleSelect = (id: string) => {
    setSelected(id);
  };

  const computeTotal = (values: number[]) => {
    let total = 0;
    for (const value of values) {
      total += value;
    }
    return total;
  };

  const handleNextPage = () => {
    setPage(current => current + 1);
  };

  const renderEmpty = () => {
    return <p className="empty">Nothing here yet.</p>;
  };

  const parseFilters = (search: string) => {
    const filters: Record<string, string> = {};
    for (const part of search.split('&')) {
      const [key, value] = part.split('=');
      if (key && value) {
        filters[key] = decodeURIComponent(value);
      }
    }
    return filters;
  };

  const handleOpen = () => {
    setOpen(true);
  };

  const handlePreviousPage = () => {
    setPage(current => Math.max(0, current - 1));
  };

  return (
    <div role="dialog" className="invoice-import-dialog">
      <InvoiceStatusBadge label="Invoice status badge" />
      <InvoiceSortSelect />
      <Icon size="small" />
      <DateLabel />
      <button type="button" onClick={handleOpen}>Open</button>
      <button type="button" disabled={page === 0} onClick={handlePreviousPage}>Back</button>
    </div>
  );
}
