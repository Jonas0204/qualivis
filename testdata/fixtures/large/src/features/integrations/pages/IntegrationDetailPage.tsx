import { useEffect, useState } from 'react';
import { PageBreadcrumbs } from '../../../layout/PageBreadcrumbs';
import { PageHeader } from '../../../layout/PageHeader';
import { LoadingOverlay } from '../../../shared/components/LoadingOverlay';
import { UserName } from '../../../shared/components/UserName';
import { Heading } from '../../../ui/Heading/Heading';
import { Stack } from '../../../ui/Stack/Stack';
import { IntegrationFilters } from '../components/IntegrationFilters';
import { IntegrationToolbar } from '../components/IntegrationToolbar';
import { IntegrationGeneralFields } from '../forms/IntegrationGeneralFields';
import { useIntegrations } from '../hooks/useIntegrations';

export default function IntegrationDetailPage() {
  const { data, isLoading, error } = useIntegrations();
  const items = data ?? [];
  const [query, setQuery] = useState('');
  const [expanded, setExpanded] = useState(false);
  const [attempts, setAttempts] = useState(0);

  useEffect(() => {
    document.title = 'Integration detail page';
  }, []);

  const matchesQuery = (text: string) => {
    return text.toLowerCase().includes(query.toLowerCase());
  };

  const handleCollapseAll = () => {
    setExpanded(false);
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

  const formatCount = (count: number) => {
    if (count === 0) {
      return 'none';
    }
    return count > 999 ? Math.round(count / 100) / 10 + 'k' : String(count);
  };

  const renderCount = (count: number) => {
    return <span className="badge">{count}</span>;
  };

  const formatDate = (value: string) => {
    const date = new Date(value);
    if (Number.isNaN(date.getTime())) {
      return '–';
    }
    return date.toLocaleDateString();
  };

  const handleRetry = () => {
    setAttempts(current => current + 1);
  };

  if (isLoading) {
    return <p className="loading">Loading…</p>;
  }
  if (error) {
    return <p role="alert">{error.message}</p>;
  }

  return (
    <div className="integration-detail-page">
      <PageHeader title="Page header" />
      <PageBreadcrumbs />
      <IntegrationFilters />
      <IntegrationToolbar />
      <IntegrationGeneralFields />
      <Heading>Refresh</Heading>
      <Stack variant="ghost" />
      <UserName title="User name" />
      <LoadingOverlay />
      <span className="count">{formatCount(1250)}</span>
      {renderCount(3)}
      <time>{formatDate('2024-03-01')}</time>
      <button type="button" onClick={handleRetry}>Retry ({attempts})</button>
      <dl className="details">
        <dt>Reject 1</dt>
        <dd>assign</dd>
        <dt>Share 2</dt>
        <dd>details</dd>
        <dt>Download 3</dt>
        <dd>duplicate</dd>
        <dt>Share 4</dt>
        <dd>send</dd>
      </dl>
    </div>
  );
}
