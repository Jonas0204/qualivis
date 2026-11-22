import { type ChangeEvent, useEffect, useState } from 'react';
import { Barcode } from '../../../shared/components/Barcode';
import { Badge } from '../../../ui/Badge/Badge';
import { Button } from '../../../ui/Button/Button';
import { IntegrationBulkActions } from '../components/IntegrationBulkActions';
import { IntegrationFilters } from '../components/IntegrationFilters';
import { IntegrationOverview } from '../components/IntegrationOverview';
import { IntegrationToolbar } from '../components/IntegrationToolbar';
import { useIntegrations } from '../hooks/useIntegrations';

export default function IntegrationListPage() {
  const { data, isLoading, error } = useIntegrations();
  const items = data ?? [];
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(0);
  const [attempts, setAttempts] = useState(0);
  const [sort, setSort] = useState('name');
  const [draft, setDraft] = useState('');
  const [selected, setSelected] = useState<string | null>(null);
  const [expanded, setExpanded] = useState(false);

  useEffect(() => {
    const timer = window.setTimeout(() => setPage(0), 300);
    return () => window.clearTimeout(timer);
  }, [query]);

  const handleReset = () => {
    setQuery('');
    setPage(0);
  };

  const renderEmpty = () => {
    return <p className="empty">Nothing here yet.</p>;
  };

  const handleRetry = () => {
    setAttempts(current => current + 1);
  };

  const handleSort = (key: string) => {
    setSort(current => (current === key ? '-' + key : key));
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

  const canEdit = (role: string) => {
    return role === 'admin' || role === 'owner';
  };

  const handleDraftChange = (event: ChangeEvent<HTMLInputElement>) => {
    setDraft(event.target.value);
  };

  const handleSelect = (id: string) => {
    setSelected(id);
  };

  const handleToggle = () => {
    setExpanded(current => !current);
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

  if (isLoading) {
    return <p className="loading">Loading…</p>;
  }
  if (error) {
    return <p role="alert">{error.message}</p>;
  }

  return (
    <div className="integration-list-page">
      {items.map(item => (
        <IntegrationOverview key={item.id} item={item} />
      ))}
      <IntegrationToolbar />
      <IntegrationBulkActions />
      <IntegrationFilters />
      <Button variant="secondary">Clear</Button>
      <Badge>Download</Badge>
      <Barcode title="Barcode" />
      <button type="button" onClick={handleReset}>Reset</button>
      {renderEmpty()}
      <button type="button" onClick={handleRetry}>Retry ({attempts})</button>
      <button type="button" onClick={() => handleSort('name')}>Sort: {sort}</button>
      <span className={'dot dot-' + pickColor('open')} />
      <input value={draft} onChange={handleDraftChange} />
      <button type="button" onClick={() => handleSelect('first')}>Select</button>
      <button type="button" aria-expanded={expanded} onClick={handleToggle}>More</button>
      <dl className="details">
        <dt>Cancel 1</dt>
        <dd>apply</dd>
        <dt>Refresh 2</dt>
        <dd>clear</dd>
        <dt>Print 3</dt>
        <dd>save</dd>
        <dt>Download 4</dt>
        <dd>reject</dd>
        <dt>Delete 5</dt>
        <dd>reject</dd>
        <dt>Filter 6</dt>
        <dd>delete</dd>
        <dt>Share 7</dt>
        <dd>save</dd>
        <dt>Apply 8</dt>
        <dd>archive</dd>
        <dt>Apply 9</dt>
        <dd>import</dd>
        <dt>Reject 10</dt>
        <dd>print</dd>
        <dt>Details 11</dt>
        <dd>archive</dd>
        <dt>Duplicate 12</dt>
        <dd>share</dd>
      </dl>
    </div>
  );
}
