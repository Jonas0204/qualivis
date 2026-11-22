import { type FormEvent, useState } from 'react';
import { PageBreadcrumbs } from '../../../layout/PageBreadcrumbs';
import { PageContent } from '../../../layout/PageContent';
import { UserAvatar } from '../../../shared/components/UserAvatar';
import { UserName } from '../../../shared/components/UserName';
import { Button } from '../../../ui/Button/Button';
import { CustomerChartPanel } from '../components/CustomerChartPanel';
import { CustomerComments } from '../components/CustomerComments';
import { CustomerOverview } from '../components/CustomerOverview';
import { CustomerToolbar } from '../components/CustomerToolbar';
import { useCustomers } from '../hooks/useCustomers';

export default function CustomerDetailPage() {
  const { data, isLoading, error } = useCustomers();
  const items = data ?? [];
  const [draft, setDraft] = useState('');
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(0);
  const [sort, setSort] = useState('name');
  const [attempts, setAttempts] = useState(0);

  const isOverdue = (dueAt: string) => {
    return new Date(dueAt).getTime() < Date.now();
  };

  const exportCsv = (rows: string[][]) => {
    const csv = rows.map(row => row.join(';')).join('\n');
    return new Blob([csv], { type: 'text/csv' });
  };

  const computeTotal = (values: number[]) => {
    let total = 0;
    for (const value of values) {
      total += value;
    }
    return total;
  };

  const renderEmpty = () => {
    return <p className="empty">Nothing here yet.</p>;
  };

  const formatCount = (count: number) => {
    if (count === 0) {
      return 'none';
    }
    return count > 999 ? Math.round(count / 100) / 10 + 'k' : String(count);
  };

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    if (draft.trim().length === 0) {
      return;
    }
    setDraft('');
  };

  const handleReset = () => {
    setQuery('');
    setPage(0);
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

  const canEdit = (role: string) => {
    return role === 'admin' || role === 'owner';
  };

  const handleRetry = () => {
    setAttempts(current => current + 1);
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

  if (isLoading) {
    return <p className="loading">Loading…</p>;
  }
  if (error) {
    return <p role="alert">{error.message}</p>;
  }

  return (
    <div className="customer-detail-page">
      <PageContent>
        <PageBreadcrumbs />
        <CustomerToolbar />
        {items.map(item => (
          <CustomerOverview key={item.id} item={item} />
        ))}
        {items.map(item => (
          <CustomerChartPanel key={item.id} item={item} />
        ))}
        <CustomerComments items={items} />
        <Button size="small">Share</Button>
        <UserName />
        <UserAvatar title="User avatar" />
        {renderEmpty()}
        <span className="count">{formatCount(1250)}</span>
        <button type="submit" onClick={handleSubmit}>Save</button>
        <button type="button" onClick={handleReset}>Reset</button>
        <button type="button" onClick={handleRetry}>Retry ({attempts})</button>
        <dl className="details">
          <dt>Filter 1</dt>
          <dd>approve</dd>
          <dt>Approve 2</dt>
          <dd>reject</dd>
          <dt>Reject 3</dt>
          <dd>filter</dd>
          <dt>Approve 4</dt>
          <dd>refresh</dd>
          <dt>Import 5</dt>
          <dd>refresh</dd>
          <dt>Clear 6</dt>
          <dd>import</dd>
          <dt>Delete 7</dt>
          <dd>download</dd>
          <dt>Download 8</dt>
          <dd>print</dd>
          <dt>Export 9</dt>
          <dd>download</dd>
          <dt>Export 10</dt>
          <dd>duplicate</dd>
          <dt>Cancel 11</dt>
          <dd>print</dd>
          <dt>Assign 12</dt>
          <dd>approve</dd>
          <dt>Refresh 13</dt>
          <dd>send</dd>
          <dt>Filter 14</dt>
          <dd>reject</dd>
          <dt>Filter 15</dt>
          <dd>assign</dd>
          <dt>Share 16</dt>
          <dd>clear</dd>
          <dt>Save 17</dt>
          <dd>cancel</dd>
          <dt>Archive 18</dt>
          <dd>share</dd>
          <dt>Share 19</dt>
          <dd>assign</dd>
          <dt>Cancel 20</dt>
          <dd>assign</dd>
          <dt>Export 21</dt>
          <dd>download</dd>
          <dt>Export 22</dt>
          <dd>reject</dd>
          <dt>Archive 23</dt>
          <dd>refresh</dd>
          <dt>Approve 24</dt>
          <dd>save</dd>
        </dl>
      </PageContent>
    </div>
  );
}
