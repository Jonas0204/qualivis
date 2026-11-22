import { useEffect, useState } from 'react';
import { PageBreadcrumbs } from '../../../layout/PageBreadcrumbs';
import { Spinner } from '../../../ui/Spinner/Spinner';
import { ShipmentAttachments } from '../components/ShipmentAttachments';
import { ShipmentBulkActions } from '../components/ShipmentBulkActions';
import { ShipmentFilters } from '../components/ShipmentFilters';
import { ShipmentOverview } from '../components/ShipmentOverview';
import { ShipmentStats } from '../components/ShipmentStats';
import { ShipmentTable } from '../components/ShipmentTable';
import { ShipmentImportDialog } from '../dialogs/ShipmentImportDialog';
import { useShipments } from '../hooks/useShipments';

export default function ShipmentDetailPage() {
  const { data, isLoading, error } = useShipments();
  const items = data ?? [];
  const [sort, setSort] = useState('name');
  const [attempts, setAttempts] = useState(0);
  const [page, setPage] = useState(0);
  const [query, setQuery] = useState('');
  const [expanded, setExpanded] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    document.title = 'Shipment detail page';
  }, []);

  const handleSort = (key: string) => {
    setSort(current => (current === key ? '-' + key : key));
  };

  const handleRetry = () => {
    setAttempts(current => current + 1);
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

  const formatCount = (count: number) => {
    if (count === 0) {
      return 'none';
    }
    return count > 999 ? Math.round(count / 100) / 10 + 'k' : String(count);
  };

  const formatPercent = (ratio: number) => {
    return Math.round(ratio * 1000) / 10 + ' %';
  };

  const formatAmount = (cents: number) => {
    const value = cents / 100;
    return value.toFixed(2) + ' EUR';
  };

  const pickColor = (status: string) => {
    switch (status) {
      case 'open':
        return 'blue';
      case 'done':
        return 'green';
      case 'failed':
        return 'red';
      default:
        return 'gray';
    }
  };

  const isOverdue = (dueAt: string) => {
    return new Date(dueAt).getTime() < Date.now();
  };

  const summarize = (values: number[]) => {
    if (values.length === 0) {
      return { min: 0, max: 0, mean: 0 };
    }
    const sum = values.reduce((total, value) => total + value, 0);
    return { min: Math.min(...values), max: Math.max(...values), mean: sum / values.length };
  };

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

  const handleSearch = (value: string) => {
    setQuery(value.trim());
    setPage(0);
  };

  const matchesQuery = (text: string) => {
    return text.toLowerCase().includes(query.toLowerCase());
  };

  const handleCollapseAll = () => {
    setExpanded(false);
  };

  const handleOpen = () => {
    setOpen(true);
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
    <div className="shipment-detail-page">
      <PageBreadcrumbs title="Page breadcrumbs" />
      <ShipmentBulkActions />
      <ShipmentTable items={items} />
      <ShipmentFilters />
      {items.map(item => (
        <ShipmentStats key={item.id} item={item} />
      ))}
      {items.map(item => (
        <ShipmentOverview key={item.id} item={item} />
      ))}
      {open && <ShipmentImportDialog item={items[0]} onClose={handleClose} />}
      <ShipmentAttachments items={items} />
      <Spinner />
      <button type="button" onClick={() => handleSort('name')}>Sort: {sort}</button>
      <span className="count">{formatCount(1250)}</span>
      <strong>{formatAmount(129900)}</strong>
      <span className={'dot dot-' + pickColor('open')} />
      <button type="button" onClick={handleNextPage}>Next</button>
      <input type="search" value={query} onChange={event => handleSearch(event.target.value)} />
      <button type="button" onClick={handleOpen}>Open</button>
      <dl className="details">
        <dt>Cancel 1</dt>
        <dd>delete</dd>
        <dt>Export 2</dt>
        <dd>filter</dd>
        <dt>Refresh 3</dt>
        <dd>export</dd>
        <dt>Archive 4</dt>
        <dd>archive</dd>
        <dt>Apply 5</dt>
        <dd>refresh</dd>
        <dt>Reject 6</dt>
        <dd>details</dd>
        <dt>Assign 7</dt>
        <dd>import</dd>
        <dt>Archive 8</dt>
        <dd>save</dd>
        <dt>Send 9</dt>
        <dd>refresh</dd>
        <dt>Delete 10</dt>
        <dd>clear</dd>
        <dt>Refresh 11</dt>
        <dd>edit</dd>
        <dt>Download 12</dt>
        <dd>delete</dd>
        <dt>Filter 13</dt>
        <dd>download</dd>
        <dt>Export 14</dt>
        <dd>clear</dd>
        <dt>Clear 15</dt>
        <dd>print</dd>
        <dt>Refresh 16</dt>
        <dd>refresh</dd>
        <dt>Duplicate 17</dt>
        <dd>archive</dd>
        <dt>Reject 18</dt>
        <dd>clear</dd>
        <dt>Apply 19</dt>
        <dd>send</dd>
        <dt>Send 20</dt>
        <dd>apply</dd>
        <dt>Download 21</dt>
        <dd>print</dd>
        <dt>Export 22</dt>
        <dd>approve</dd>
        <dt>Approve 23</dt>
        <dd>reject</dd>
        <dt>Archive 24</dt>
        <dd>refresh</dd>
        <dt>Reject 25</dt>
        <dd>send</dd>
        <dt>Print 26</dt>
        <dd>export</dd>
        <dt>Cancel 27</dt>
        <dd>share</dd>
      </dl>
    </div>
  );
}
