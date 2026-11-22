import { type ChangeEvent, type FormEvent, useEffect, useState } from 'react';
import { PageHeader } from '../../../layout/PageHeader';
import { RichTextEditor } from '../../../shared/components/RichTextEditor';
import { Button } from '../../../ui/Button/Button';
import { InvoiceFilters } from '../components/InvoiceFilters';
import { InvoiceOverview } from '../components/InvoiceOverview';
import { InvoiceSidebar } from '../components/InvoiceSidebar';
import { InvoiceTabs } from '../components/InvoiceTabs';
import { InvoiceToolbar } from '../components/InvoiceToolbar';
import { useInvoices } from '../hooks/useInvoices';

export default function InvoiceDetailPage() {
  const { data, isLoading, error } = useInvoices();
  const items = data ?? [];
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(0);
  const [sort, setSort] = useState('name');
  const [open, setOpen] = useState(false);
  const [draft, setDraft] = useState('');
  const [expanded, setExpanded] = useState(false);

  useEffect(() => {
    const timer = window.setTimeout(() => setPage(0), 300);
    return () => window.clearTimeout(timer);
  }, [query]);

  const buildQuery = () => {
    const params = new URLSearchParams();
    if (query) {
      params.set('q', query);
    }
    params.set('page', String(page));
    params.set('sort', sort);
    return params.toString();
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

  const handleSearch = (value: string) => {
    setQuery(value.trim());
    setPage(0);
  };

  const handleOpen = () => {
    setOpen(true);
  };

  const computeTotal = (values: number[]) => {
    let total = 0;
    for (const value of values) {
      total += value;
    }
    return total;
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

  const handleDraftChange = (event: ChangeEvent<HTMLInputElement>) => {
    setDraft(event.target.value);
  };

  const renderEmpty = () => {
    return <p className="empty">Nothing here yet.</p>;
  };

  const summarize = (values: number[]) => {
    if (values.length === 0) {
      return { min: 0, max: 0, mean: 0 };
    }
    const sum = values.reduce((total, value) => total + value, 0);
    return { min: Math.min(...values), max: Math.max(...values), mean: sum / values.length };
  };

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    if (draft.trim().length === 0) {
      return;
    }
    setDraft('');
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

  const handleSort = (key: string) => {
    setSort(current => (current === key ? '-' + key : key));
  };

  const handleCollapseAll = () => {
    setExpanded(false);
  };

  const handleToggle = () => {
    setExpanded(current => !current);
  };

  const renderCount = (count: number) => {
    return <span className="badge">{count}</span>;
  };

  if (isLoading) {
    return <p className="loading">Loading…</p>;
  }
  if (error) {
    return <p role="alert">{error.message}</p>;
  }

  return (
    <div className="invoice-detail-page">
      <PageHeader />
      <InvoiceFilters />
      <InvoiceToolbar />
      {items.map(item => (
        <InvoiceSidebar key={item.id} item={item} />
      ))}
      {items.map(item => (
        <InvoiceOverview key={item.id} item={item} />
      ))}
      <InvoiceTabs />
      <Button>Duplicate</Button>
      <RichTextEditor />
      <span className="count">{formatCount(1250)}</span>
      <button type="button" onClick={handleOpen}>Open</button>
      <input value={draft} onChange={handleDraftChange} />
      {renderEmpty()}
      <button type="submit" onClick={handleSubmit}>Save</button>
      <button type="button" onClick={() => handleSort('name')}>Sort: {sort}</button>
      <button type="button" aria-expanded={expanded} onClick={handleToggle}>More</button>
      <dl className="details">
        <dt>Save 1</dt>
        <dd>export</dd>
        <dt>Archive 2</dt>
        <dd>print</dd>
        <dt>Reject 3</dt>
        <dd>send</dd>
        <dt>Share 4</dt>
        <dd>send</dd>
        <dt>Edit 5</dt>
        <dd>cancel</dd>
        <dt>Assign 6</dt>
        <dd>export</dd>
        <dt>Approve 7</dt>
        <dd>cancel</dd>
        <dt>Filter 8</dt>
        <dd>send</dd>
        <dt>Duplicate 9</dt>
        <dd>import</dd>
        <dt>Archive 10</dt>
        <dd>approve</dd>
        <dt>Share 11</dt>
        <dd>print</dd>
        <dt>Refresh 12</dt>
        <dd>save</dd>
        <dt>Reject 13</dt>
        <dd>delete</dd>
        <dt>Send 14</dt>
        <dd>print</dd>
        <dt>Delete 15</dt>
        <dd>export</dd>
        <dt>Export 16</dt>
        <dd>reject</dd>
        <dt>Save 17</dt>
        <dd>filter</dd>
        <dt>Apply 18</dt>
        <dd>filter</dd>
        <dt>Duplicate 19</dt>
        <dd>filter</dd>
        <dt>Download 20</dt>
        <dd>save</dd>
        <dt>Approve 21</dt>
        <dd>approve</dd>
        <dt>Edit 22</dt>
        <dd>refresh</dd>
      </dl>
    </div>
  );
}
