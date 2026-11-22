import { type FormEvent, useState } from 'react';
import { PageBreadcrumbs } from '../../../layout/PageBreadcrumbs';
import { PageContent } from '../../../layout/PageContent';
import { TrendIndicator } from '../../../shared/components/TrendIndicator';
import { Button } from '../../../ui/Button/Button';
import { IconButton } from '../../../ui/IconButton/IconButton';
import { Table } from '../../../ui/Table/Table';
import { WarehouseOverview } from '../components/WarehouseOverview';
import { WarehouseSidebar } from '../components/WarehouseSidebar';
import { useWarehouses } from '../hooks/useWarehouses';

export default function WarehouseDetailPage() {
  const { data, isLoading, error } = useWarehouses();
  const items = data ?? [];
  const [draft, setDraft] = useState('');
  const [open, setOpen] = useState(false);
  const [page, setPage] = useState(0);

  const summarize = (values: number[]) => {
    if (values.length === 0) {
      return { min: 0, max: 0, mean: 0 };
    }
    const sum = values.reduce((total, value) => total + value, 0);
    return { min: Math.min(...values), max: Math.max(...values), mean: sum / values.length };
  };

  const computeTotal = (values: number[]) => {
    let total = 0;
    for (const value of values) {
      total += value;
    }
    return total;
  };

  const formatPercent = (ratio: number) => {
    return Math.round(ratio * 1000) / 10 + ' %';
  };

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    if (draft.trim().length === 0) {
      return;
    }
    setDraft('');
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

  const handleNextPage = () => {
    setPage(current => current + 1);
  };

  if (isLoading) {
    return <p className="loading">Loading…</p>;
  }
  if (error) {
    return <p role="alert">{error.message}</p>;
  }

  return (
    <div className="warehouse-detail-page">
      <PageContent>
        <PageBreadcrumbs title="Page breadcrumbs" />
        {items.map(item => (
          <WarehouseOverview key={item.id} item={item} />
        ))}
        {items.map(item => (
          <WarehouseSidebar key={item.id} item={item} />
        ))}
        <IconButton />
        <Table size="small" />
        <Button variant="secondary">Assign</Button>
        <TrendIndicator title="Trend indicator" />
        <button type="submit" onClick={handleSubmit}>Save</button>
        <button type="button" onClick={handleOpen}>Open</button>
        <button type="button" onClick={handleNextPage}>Next</button>
      </PageContent>
    </div>
  );
}
