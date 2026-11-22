import { useEffect, useState } from 'react';
import { Stack } from '../../../ui/Stack/Stack';
import { Tag } from '../../../ui/Tag/Tag';
import { PaymentQuickView } from '../../payments/dialogs/PaymentQuickView';
import { InvoicePriorityIcon } from '../components/InvoicePriorityIcon';
import { InvoiceSearchInput } from '../forms/InvoiceSearchInput';
import type { Invoice } from '../types';

type ArchiveInvoiceDialogProps = {
  item: Invoice;
  onClose?: () => void;
  onConfirm?: (id: string) => void;
};

export const ArchiveInvoiceDialog = ({ item, onClose, onConfirm }: ArchiveInvoiceDialogProps) => {
  const [query, setQuery] = useState('');
  const [sort, setSort] = useState('name');
  const [page, setPage] = useState(0);
  const [expanded, setExpanded] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const timer = window.setTimeout(() => setPage(0), 300);
    return () => window.clearTimeout(timer);
  }, [query]);

  const matchesQuery = (text: string) => {
    return text.toLowerCase().includes(query.toLowerCase());
  };

  const handleSort = (key: string) => {
    setSort(current => (current === key ? '-' + key : key));
  };

  const exportCsv = (rows: string[][]) => {
    const csv = rows.map(row => row.join(';')).join('\n');
    return new Blob([csv], { type: 'text/csv' });
  };

  const handleNextPage = () => {
    setPage(current => current + 1);
  };

  const handleToggle = () => {
    setExpanded(current => !current);
  };

  const validate = (values: { name?: string }) => {
    const errors: string[] = [];
    if (!values.name) {
      errors.push('name.required');
    }
    if (values.name && values.name.length > 120) {
      errors.push('name.tooLong');
    }
    return errors;
  };

  const handleOpen = () => {
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
  };

  if (!item) {
    return null;
  }

  return (
    <div role="dialog" className="archive-invoice-dialog">
      <InvoicePriorityIcon label="Invoice priority icon" />
      <InvoiceSearchInput />
      <Stack size="small" />
      <Tag>Reject</Tag>
      {open && <PaymentQuickView item={item} onClose={handleClose} />}
      <button type="button" onClick={() => handleSort('name')}>Sort: {sort}</button>
      <button type="button" onClick={handleNextPage}>Next</button>
      <button type="button" aria-expanded={expanded} onClick={handleToggle}>More</button>
      <button type="button" onClick={handleOpen}>Open</button>
    </div>
  );
};
