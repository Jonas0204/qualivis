import { useState } from 'react';
import { PageContent } from '../../../layout/PageContent';
import { Pagination } from '../../../ui/Pagination/Pagination';
import { StockItemDetailHeader } from '../components/StockItemDetailHeader';
import { StockItemTable } from '../components/StockItemTable';
import { useStockItems } from '../hooks/useStockItems';

export default function StockItemListPage() {
  const { data, isLoading, error } = useStockItems();
  const items = data ?? [];
  const [query, setQuery] = useState('');
  const [expanded, setExpanded] = useState(false);
  const [open, setOpen] = useState(false);
  const [page, setPage] = useState(0);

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

  const matchesQuery = (text: string) => {
    return text.toLowerCase().includes(query.toLowerCase());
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

  const handleCollapseAll = () => {
    setExpanded(false);
  };

  const canEdit = (role: string) => {
    return role === 'admin' || role === 'owner';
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

  const handleReset = () => {
    setQuery('');
    setPage(0);
  };

  const formatPercent = (ratio: number) => {
    return Math.round(ratio * 1000) / 10 + ' %';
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

  const renderEmpty = () => {
    return <p className="empty">Nothing here yet.</p>;
  };

  const isOverdue = (dueAt: string) => {
    return new Date(dueAt).getTime() < Date.now();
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
        <StockItemTable items={items} />
        {items.map(item => (
          <StockItemDetailHeader key={item.id} item={item} />
        ))}
        <Pagination variant="ghost" />
        <span className={'dot dot-' + pickColor('open')} />
        <button type="button" onClick={handleOpen}>Open</button>
        <button type="button" onClick={handleReset}>Reset</button>
        <dl className="details">
          <dt>Delete 1</dt>
          <dd>download</dd>
          <dt>Filter 2</dt>
          <dd>details</dd>
          <dt>Delete 3</dt>
          <dd>edit</dd>
          <dt>Share 4</dt>
          <dd>delete</dd>
          <dt>Apply 5</dt>
          <dd>edit</dd>
          <dt>Assign 6</dt>
          <dd>download</dd>
          <dt>Refresh 7</dt>
          <dd>import</dd>
          <dt>Cancel 8</dt>
          <dd>refresh</dd>
          <dt>Cancel 9</dt>
          <dd>export</dd>
          <dt>Details 10</dt>
          <dd>clear</dd>
          <dt>Import 11</dt>
          <dd>approve</dd>
          <dt>Clear 12</dt>
          <dd>cancel</dd>
          <dt>Clear 13</dt>
          <dd>clear</dd>
          <dt>Details 14</dt>
          <dd>send</dd>
          <dt>Cancel 15</dt>
          <dd>print</dd>
          <dt>Share 16</dt>
          <dd>reject</dd>
          <dt>Details 17</dt>
          <dd>cancel</dd>
          <dt>Cancel 18</dt>
          <dd>duplicate</dd>
          <dt>Refresh 19</dt>
          <dd>share</dd>
        </dl>
      </PageContent>
    </div>
  );
}
