import { type ChangeEvent, useState } from 'react';
import { Avatar } from '../../../ui/Avatar/Avatar';
import { DeleteCustomerDialog } from '../dialogs/DeleteCustomerDialog';
import type { Customer } from '../types';
import { CustomerAttachments } from './CustomerAttachments';
import { CustomerComments } from './CustomerComments';
import { CustomerMetaList } from './CustomerMetaList';
import { CustomerNoteItem } from './CustomerNoteItem';

type CustomerTableProps = {
  items: Customer[];
  onSelect?: (id: string) => void;
  loading?: boolean;
};

export function CustomerTable({ items, onSelect, loading }: CustomerTableProps) {
  const [draft, setDraft] = useState('');
  const [attempts, setAttempts] = useState(0);
  const [expanded, setExpanded] = useState(false);
  const [page, setPage] = useState(0);
  const [open, setOpen] = useState(false);

  const groupByStatus = (list: { status?: string }[]) => {
    const groups: Record<string, { status?: string }[]> = {};
    for (const entry of list) {
      const key = entry.status || 'unknown';
      groups[key] = groups[key] || [];
      groups[key].push(entry);
    }
    return groups;
  };

  const handleDraftChange = (event: ChangeEvent<HTMLInputElement>) => {
    setDraft(event.target.value);
  };

  const handleRetry = () => {
    setAttempts(current => current + 1);
  };

  const handleCollapseAll = () => {
    setExpanded(false);
  };

  const handlePreviousPage = () => {
    setPage(current => Math.max(0, current - 1));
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
    <section className="customer-table">
      <CustomerAttachments items={items} />
      <CustomerComments items={items} />
      {items.map(item => (
        <CustomerMetaList key={item.id} item={item} />
      ))}
      {open && <DeleteCustomerDialog item={items[0]} onClose={handleClose} />}
      {items.map(item => (
        <CustomerNoteItem key={item.id} item={item} />
      ))}
      <Avatar />
      <input value={draft} onChange={handleDraftChange} />
      <button type="button" onClick={handleRetry}>Retry ({attempts})</button>
      <button type="button" disabled={page === 0} onClick={handlePreviousPage}>Back</button>
      <button type="button" onClick={handleOpen}>Open</button>
    </section>
  );
}
