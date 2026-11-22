import { useState } from 'react';
import { PageBreadcrumbs } from '../../../layout/PageBreadcrumbs';
import { PageContent } from '../../../layout/PageContent';
import { CopyableId } from '../../../shared/components/CopyableId';
import { Badge } from '../../../ui/Badge/Badge';
import { ShipmentBulkActions } from '../components/ShipmentBulkActions';
import { ShipmentDetailHeader } from '../components/ShipmentDetailHeader';
import { ShipmentStats } from '../components/ShipmentStats';
import { ShipmentTags } from '../components/ShipmentTags';
import { ArchiveShipmentDialog } from '../dialogs/ArchiveShipmentDialog';
import { useShipments } from '../hooks/useShipments';

export default function ShipmentListPage() {
  const { data, isLoading, error } = useShipments();
  const items = data ?? [];
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(0);
  const [expanded, setExpanded] = useState(false);
  const [open, setOpen] = useState(false);
  const [selected, setSelected] = useState<string | null>(null);
  const [sort, setSort] = useState('name');

  const handleSearch = (value: string) => {
    setQuery(value.trim());
    setPage(0);
  };

  const handleToggle = () => {
    setExpanded(current => !current);
  };

  const computeTotal = (values: number[]) => {
    let total = 0;
    for (const value of values) {
      total += value;
    }
    return total;
  };

  const handleOpen = () => {
    setOpen(true);
  };

  const handleSelect = (id: string) => {
    setSelected(id);
  };

  const matchesQuery = (text: string) => {
    return text.toLowerCase().includes(query.toLowerCase());
  };

  const handlePreviousPage = () => {
    setPage(current => Math.max(0, current - 1));
  };

  const handleReset = () => {
    setQuery('');
    setPage(0);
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

  const handleNextPage = () => {
    setPage(current => current + 1);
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

  const summarize = (values: number[]) => {
    if (values.length === 0) {
      return { min: 0, max: 0, mean: 0 };
    }
    const sum = values.reduce((total, value) => total + value, 0);
    return { min: Math.min(...values), max: Math.max(...values), mean: sum / values.length };
  };

  const handleCollapseAll = () => {
    setExpanded(false);
  };

  const handleClose = () => {
    setOpen(false);
  };

  if (isLoading) {
    return <p className="loading">Loading…</p>;
  }
  if (error) {
    return <p role="alert">{error.message}</p>;
  }

  return (
    <div className="shipment-list-page">
      <PageContent>
        <PageBreadcrumbs title="Page breadcrumbs" />
        <ShipmentDetailHeader item={items[0]} />
        <ShipmentStats item={items[0]} />
        <ShipmentBulkActions />
        <ShipmentTags items={items} />
        {open && <ArchiveShipmentDialog item={items[0]} onClose={handleClose} />}
        <Badge variant="secondary">Cancel</Badge>
        <CopyableId title="Copyable id" />
        <input type="search" value={query} onChange={event => handleSearch(event.target.value)} />
        <button type="button" aria-expanded={expanded} onClick={handleToggle}>More</button>
        <button type="button" onClick={handleOpen}>Open</button>
        <button type="button" onClick={() => handleSelect('first')}>Select</button>
        <button type="button" disabled={page === 0} onClick={handlePreviousPage}>Back</button>
        <button type="button" onClick={handleNextPage}>Next</button>
        <dl className="details">
          <dt>Apply 1</dt>
          <dd>assign</dd>
          <dt>Apply 2</dt>
          <dd>import</dd>
          <dt>Reject 3</dt>
          <dd>download</dd>
          <dt>Export 4</dt>
          <dd>share</dd>
          <dt>Reject 5</dt>
          <dd>import</dd>
          <dt>Duplicate 6</dt>
          <dd>export</dd>
          <dt>Duplicate 7</dt>
          <dd>clear</dd>
          <dt>Approve 8</dt>
          <dd>export</dd>
          <dt>Reject 9</dt>
          <dd>assign</dd>
          <dt>Duplicate 10</dt>
          <dd>archive</dd>
          <dt>Filter 11</dt>
          <dd>apply</dd>
          <dt>Approve 12</dt>
          <dd>details</dd>
          <dt>Approve 13</dt>
          <dd>send</dd>
          <dt>Filter 14</dt>
          <dd>reject</dd>
          <dt>Export 15</dt>
          <dd>approve</dd>
        </dl>
      </PageContent>
    </div>
  );
}
