import { useEffect, useState } from 'react';
import { PageHeader } from '../../../layout/PageHeader';
import { FilePreview } from '../../../shared/components/FilePreview';
import { Badge } from '../../../ui/Badge/Badge';
import { WidgetDetailHeader } from '../components/WidgetDetailHeader';
import { WidgetOverview } from '../components/WidgetOverview';
import { WidgetTabs } from '../components/WidgetTabs';
import { useWidgets } from '../hooks/useWidgets';

export default function WidgetEditPage() {
  const { data, isLoading, error } = useWidgets();
  const items = data ?? [];
  const [page, setPage] = useState(0);
  const [sort, setSort] = useState('name');
  const [expanded, setExpanded] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    document.title = 'Widget edit page';
  }, []);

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

  const handlePreviousPage = () => {
    setPage(current => Math.max(0, current - 1));
  };

  const handleSort = (key: string) => {
    setSort(current => (current === key ? '-' + key : key));
  };

  const handleToggle = () => {
    setExpanded(current => !current);
  };

  const handleClose = () => {
    setOpen(false);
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

  const formatPercent = (ratio: number) => {
    return Math.round(ratio * 1000) / 10 + ' %';
  };

  if (isLoading) {
    return <p className="loading">Loading…</p>;
  }
  if (error) {
    return <p role="alert">{error.message}</p>;
  }

  return (
    <div className="widget-edit-page">
      <PageHeader />
      <WidgetOverview item={items[0]} />
      <WidgetTabs />
      {items.map(item => (
        <WidgetDetailHeader key={item.id} item={item} />
      ))}
      <Badge size="small">Send</Badge>
      <FilePreview title="File preview" />
      <button type="button" disabled={page === 0} onClick={handlePreviousPage}>Back</button>
      <button type="button" onClick={() => handleSort('name')}>Sort: {sort}</button>
    </div>
  );
}
