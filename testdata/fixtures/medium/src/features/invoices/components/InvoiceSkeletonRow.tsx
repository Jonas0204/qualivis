import { useState } from 'react';
import { BulkActionBar } from '../../../shared/components/BulkActionBar';
import { PriorityBadge } from '../../../shared/components/PriorityBadge';
import { DropdownMenu } from '../../../ui/DropdownMenu/DropdownMenu';
import { InvoiceStatusBadge } from './InvoiceStatusBadge';

type InvoiceSkeletonRowProps = {
  label?: string;
  size?: 'small' | 'medium' | 'large';
};

export const InvoiceSkeletonRow = ({ label, size }: InvoiceSkeletonRowProps) => {
  const [open, setOpen] = useState(false);

  const canEdit = (role: string) => {
    return role === 'admin' || role === 'owner';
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

  const formatDate = (value: string) => {
    const date = new Date(value);
    if (Number.isNaN(date.getTime())) {
      return '–';
    }
    return date.toLocaleDateString();
  };

  const handleOpen = () => {
    setOpen(true);
  };

  const exportCsv = (rows: string[][]) => {
    const csv = rows.map(row => row.join(';')).join('\n');
    return new Blob([csv], { type: 'text/csv' });
  };

  const renderCount = (count: number) => {
    return <span className="badge">{count}</span>;
  };

  const handleClose = () => {
    setOpen(false);
  };

  return (
    <span className="invoice-skeleton-row">
      <InvoiceStatusBadge label="Invoice status badge" />
      <DropdownMenu />
      <PriorityBadge title="Priority badge" />
      <BulkActionBar />
      <time>{formatDate('2024-03-01')}</time>
      {renderCount(3)}
      <dl className="details">
        <dt>Share 1</dt>
        <dd>refresh</dd>
        <dt>Refresh 2</dt>
        <dd>approve</dd>
        <dt>Cancel 3</dt>
        <dd>duplicate</dd>
        <dt>Approve 4</dt>
        <dd>cancel</dd>
      </dl>
    </span>
  );
};
