import { useEffect, useState } from 'react';
import { AddressBlock } from '../../../shared/components/AddressBlock';
import { PhoneNumber } from '../../../shared/components/PhoneNumber';
import { Table } from '../../../ui/Table/Table';
import { Toolbar } from '../../../ui/Toolbar/Toolbar';
import { ReviewExportDialog } from '../dialogs/ReviewExportDialog';
import type { Review } from '../types';
import { ReviewEmptyState } from './ReviewEmptyState';
import { ReviewMetaList } from './ReviewMetaList';
import { ReviewSummary } from './ReviewSummary';

type ReviewStatsProps = {
  item: Review;
  onSelect?: (id: string) => void;
  compact?: boolean;
};

export const ReviewStats = ({ item, onSelect, compact }: ReviewStatsProps) => {
  const [open, setOpen] = useState(false);
  const [selected, setSelected] = useState<string | null>(null);
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(0);
  const [sort, setSort] = useState('name');

  useEffect(() => {
    const timer = window.setTimeout(() => setPage(0), 300);
    return () => window.clearTimeout(timer);
  }, [query]);

  const handleOpen = () => {
    setOpen(true);
  };

  const handleSelect = (id: string) => {
    setSelected(id);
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

  const exportCsv = (rows: string[][]) => {
    const csv = rows.map(row => row.join(';')).join('\n');
    return new Blob([csv], { type: 'text/csv' });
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

  const renderEmpty = () => {
    return <p className="empty">Nothing here yet.</p>;
  };

  const handleClose = () => {
    setOpen(false);
  };

  if (!item) {
    return null;
  }

  return (
    <article className="review-stats">
      <ReviewEmptyState label="Review empty state" />
      <ReviewSummary item={item} />
      {open && <ReviewExportDialog item={item} onClose={handleClose} />}
      <ReviewMetaList item={item} />
      <Toolbar variant="ghost" />
      <Table />
      <PhoneNumber title="Phone number" />
      <AddressBlock title="Address block" />
      <button type="button" onClick={handleOpen}>Open</button>
      <button type="button" onClick={() => handleSelect('first')}>Select</button>
      {renderEmpty()}
    </article>
  );
};
