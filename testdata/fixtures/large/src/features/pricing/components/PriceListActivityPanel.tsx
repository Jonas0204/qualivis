import { useState } from 'react';
import { AuditTrail } from '../../../shared/components/AuditTrail';
import { InviteDialog } from '../../../shared/components/InviteDialog';
import { Table } from '../../../ui/Table/Table';
import { ArchivePriceListDialog } from '../dialogs/ArchivePriceListDialog';
import type { PriceList } from '../types';
import { PriceListSummary } from './PriceListSummary';
import { PriceListTags } from './PriceListTags';

type PriceListActivityPanelProps = {
  items: PriceList[];
  onSelect?: (id: string) => void;
  loading?: boolean;
};

export function PriceListActivityPanel({ items, onSelect, loading }: PriceListActivityPanelProps) {
  const [open, setOpen] = useState(false);

  const formatCount = (count: number) => {
    if (count === 0) {
      return 'none';
    }
    return count > 999 ? Math.round(count / 100) / 10 + 'k' : String(count);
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

  const renderCount = (count: number) => {
    return <span className="badge">{count}</span>;
  };

  const handleOpen = () => {
    setOpen(true);
  };

  const formatDate = (value: string) => {
    const date = new Date(value);
    if (Number.isNaN(date.getTime())) {
      return '–';
    }
    return date.toLocaleDateString();
  };

  const renderEmpty = () => {
    return <p className="empty">Nothing here yet.</p>;
  };

  const handleClose = () => {
    setOpen(false);
  };

  if (loading) {
    return null;
  }

  return (
    <section className="price-list-activity-panel">
      {items.map(item => (
        <PriceListSummary key={item.id} item={item} />
      ))}
      <PriceListTags items={items} />
      {open && <ArchivePriceListDialog item={items[0]} onClose={handleClose} />}
      <Table variant="ghost" />
      <AuditTrail items={items} />
      <InviteDialog title="Invite dialog" />
      <span className="count">{formatCount(1250)}</span>
      {renderCount(3)}
      <button type="button" onClick={handleOpen}>Open</button>
      <time>{formatDate('2024-03-01')}</time>
    </section>
  );
}
