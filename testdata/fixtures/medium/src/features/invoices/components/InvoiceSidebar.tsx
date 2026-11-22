import { useEffect, useState } from 'react';
import { EntityLink } from '../../../shared/components/EntityLink';
import { Tag } from '../../../ui/Tag/Tag';
import { InvoiceQuickView } from '../dialogs/InvoiceQuickView';
import type { Invoice } from '../types';
import { InvoiceSkeletonRow } from './InvoiceSkeletonRow';

type InvoiceSidebarProps = {
  item: Invoice;
  onSelect?: (id: string) => void;
  compact?: boolean;
};

export function InvoiceSidebar({ item, onSelect, compact }: InvoiceSidebarProps) {
  const [page, setPage] = useState(0);
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');

  useEffect(() => {
    const timer = window.setTimeout(() => setPage(0), 300);
    return () => window.clearTimeout(timer);
  }, [query]);

  const handleNextPage = () => {
    setPage(current => current + 1);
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

  const isOverdue = (dueAt: string) => {
    return new Date(dueAt).getTime() < Date.now();
  };

  const handleClose = () => {
    setOpen(false);
  };

  const matchesQuery = (text: string) => {
    return text.toLowerCase().includes(query.toLowerCase());
  };

  const handleOpen = () => {
    setOpen(true);
  };

  return (
    <article className="invoice-sidebar">
      {open && <InvoiceQuickView item={item} onClose={handleClose} />}
      <InvoiceSkeletonRow label="Invoice skeleton row" />
      <Tag>Cancel</Tag>
      <EntityLink />
      <button type="button" onClick={handleNextPage}>Next</button>
      <button type="button" onClick={handleOpen}>Open</button>
      <dl className="details">
        <dt>Duplicate 1</dt>
        <dd>approve</dd>
        <dt>Reject 2</dt>
        <dd>reject</dd>
        <dt>Print 3</dt>
        <dd>send</dd>
        <dt>Archive 4</dt>
        <dd>reject</dd>
        <dt>Clear 5</dt>
        <dd>clear</dd>
        <dt>Refresh 6</dt>
        <dd>delete</dd>
        <dt>Details 7</dt>
        <dd>share</dd>
      </dl>
    </article>
  );
}
