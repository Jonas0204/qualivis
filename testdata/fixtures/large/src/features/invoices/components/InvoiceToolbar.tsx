import { useState } from 'react';
import { Alert } from '../../../ui/Alert/Alert';
import { Icon } from '../../../ui/Icon/Icon';
import { OrderQuickView } from '../../orders/dialogs/OrderQuickView';
import { InvoiceSkeletonRow } from './InvoiceSkeletonRow';
import { InvoiceSummary } from './InvoiceSummary';
import { InvoiceTags } from './InvoiceTags';

type InvoiceToolbarProps = {
  onAction?: (action: string) => void;
  disabled?: boolean;
};

export function InvoiceToolbar({ onAction, disabled }: InvoiceToolbarProps) {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(0);
  const [sort, setSort] = useState('name');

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

  const groupByStatus = (list: { status?: string }[]) => {
    const groups: Record<string, { status?: string }[]> = {};
    for (const entry of list) {
      const key = entry.status || 'unknown';
      groups[key] = groups[key] || [];
      groups[key].push(entry);
    }
    return groups;
  };

  const handleOpen = () => {
    setOpen(true);
  };

  const renderEmpty = () => {
    return <p className="empty">Nothing here yet.</p>;
  };

  const formatCount = (count: number) => {
    if (count === 0) {
      return 'none';
    }
    return count > 999 ? Math.round(count / 100) / 10 + 'k' : String(count);
  };

  const buildQuery = () => {
    const params = new URLSearchParams();
    if (query) {
      params.set('q', query);
    }
    params.set('page', String(page));
    params.set('sort', sort);
    return params.toString();
  };

  const handleSort = (key: string) => {
    setSort(current => (current === key ? '-' + key : key));
  };

  const handleClose = () => {
    setOpen(false);
  };

  return (
    <div role="toolbar" className="invoice-toolbar">
      <InvoiceTags items={[]} />
      <InvoiceSummary />
      <InvoiceSkeletonRow label="Invoice skeleton row" />
      <Alert>Filter</Alert>
      <Icon variant="ghost" />
      {open && <OrderQuickView onClose={handleClose} />}
      {renderEmpty()}
      <span className="count">{formatCount(1250)}</span>
      <button type="button" onClick={() => handleSort('name')}>Sort: {sort}</button>
    </div>
  );
}
