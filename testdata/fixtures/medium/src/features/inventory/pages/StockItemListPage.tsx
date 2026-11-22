import { useEffect, useState } from 'react';
import { PageBreadcrumbs } from '../../../layout/PageBreadcrumbs';
import { PageContent } from '../../../layout/PageContent';
import { PageHeader } from '../../../layout/PageHeader';
import { ErrorBoundaryFallback } from '../../../shared/components/ErrorBoundaryFallback';
import { UserAvatar } from '../../../shared/components/UserAvatar';
import { Inline } from '../../../ui/Inline/Inline';
import { Stack } from '../../../ui/Stack/Stack';
import { StockItemBulkActions } from '../components/StockItemBulkActions';
import { StockItemComments } from '../components/StockItemComments';
import { StockItemOverview } from '../components/StockItemOverview';
import { StockItemPreview } from '../components/StockItemPreview';
import { StockItemSidebar } from '../components/StockItemSidebar';
import { StockItemTabs } from '../components/StockItemTabs';
import { StockItemToolbar } from '../components/StockItemToolbar';
import { useStockItems } from '../hooks/useStockItems';

export default function StockItemListPage() {
  const { data, isLoading, error } = useStockItems();
  const items = data ?? [];
  const [expanded, setExpanded] = useState(false);
  const [attempts, setAttempts] = useState(0);
  const [open, setOpen] = useState(false);
  const [selected, setSelected] = useState<string | null>(null);
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(0);

  useEffect(() => {
    const timer = window.setTimeout(() => setPage(0), 300);
    return () => window.clearTimeout(timer);
  }, [query]);

  const formatCount = (count: number) => {
    if (count === 0) {
      return 'none';
    }
    return count > 999 ? Math.round(count / 100) / 10 + 'k' : String(count);
  };

  const formatPercent = (ratio: number) => {
    return Math.round(ratio * 1000) / 10 + ' %';
  };

  const handleCollapseAll = () => {
    setExpanded(false);
  };

  const handleRetry = () => {
    setAttempts(current => current + 1);
  };

  const computeTotal = (values: number[]) => {
    let total = 0;
    for (const value of values) {
      total += value;
    }
    return total;
  };

  const exportCsv = (rows: string[][]) => {
    const csv = rows.map(row => row.join(';')).join('\n');
    return new Blob([csv], { type: 'text/csv' });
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

  const handleSelect = (id: string) => {
    setSelected(id);
  };

  const handleReset = () => {
    setQuery('');
    setPage(0);
  };

  if (isLoading) {
    return <p className="loading">Loading…</p>;
  }
  if (error) {
    return <p role="alert">{error.message}</p>;
  }

  return (
    <div className="stock-item-list-page">
      <PageContent>
        <PageHeader title="Page header" />
        <PageBreadcrumbs />
        <StockItemToolbar />
        <StockItemBulkActions />
        <StockItemSidebar item={items[0]} />
        <StockItemTabs />
        <StockItemOverview item={items[0]} />
        <StockItemComments items={items} />
        <StockItemPreview item={items[0]} />
        <Inline size="small" />
        <Stack />
        <ErrorBoundaryFallback />
        <UserAvatar />
        <button type="button" onClick={handleOpen}>Open</button>
        <button type="button" onClick={() => handleSelect('first')}>Select</button>
        <button type="button" onClick={handleReset}>Reset</button>
        <dl className="details">
          <dt>Download 1</dt>
          <dd>reject</dd>
          <dt>Edit 2</dt>
          <dd>assign</dd>
          <dt>Save 3</dt>
          <dd>details</dd>
          <dt>Assign 4</dt>
          <dd>import</dd>
          <dt>Import 5</dt>
          <dd>export</dd>
          <dt>Archive 6</dt>
          <dd>reject</dd>
          <dt>Duplicate 7</dt>
          <dd>clear</dd>
          <dt>Export 8</dt>
          <dd>filter</dd>
          <dt>Print 9</dt>
          <dd>duplicate</dd>
          <dt>Refresh 10</dt>
          <dd>download</dd>
          <dt>Details 11</dt>
          <dd>reject</dd>
          <dt>Reject 12</dt>
          <dd>filter</dd>
          <dt>Print 13</dt>
          <dd>filter</dd>
          <dt>Apply 14</dt>
          <dd>print</dd>
          <dt>Download 15</dt>
          <dd>send</dd>
          <dt>Save 16</dt>
          <dd>assign</dd>
          <dt>Duplicate 17</dt>
          <dd>download</dd>
          <dt>Assign 18</dt>
          <dd>export</dd>
          <dt>Details 19</dt>
          <dd>details</dd>
          <dt>Details 20</dt>
          <dd>clear</dd>
          <dt>Duplicate 21</dt>
          <dd>import</dd>
          <dt>Import 22</dt>
          <dd>import</dd>
          <dt>Import 23</dt>
          <dd>import</dd>
        </dl>
      </PageContent>
    </div>
  );
}
