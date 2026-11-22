import { type FormEvent, useEffect, useState } from 'react';
import { PageBreadcrumbs } from '../../../layout/PageBreadcrumbs';
import { PageContent } from '../../../layout/PageContent';
import { PageHeader } from '../../../layout/PageHeader';
import { JsonViewer } from '../../../shared/components/JsonViewer';
import { UserAvatar } from '../../../shared/components/UserAvatar';
import { Pagination } from '../../../ui/Pagination/Pagination';
import { WidgetBulkActions } from '../components/WidgetBulkActions';
import { WidgetEmptyState } from '../components/WidgetEmptyState';
import { WidgetFilters } from '../components/WidgetFilters';
import { WidgetOverview } from '../components/WidgetOverview';
import { WidgetToolbar } from '../components/WidgetToolbar';
import { useWidgets } from '../hooks/useWidgets';

export default function CreateWidgetPage() {
  const { data, isLoading, error } = useWidgets();
  const items = data ?? [];
  const [page, setPage] = useState(0);
  const [draft, setDraft] = useState('');
  const [attempts, setAttempts] = useState(0);

  useEffect(() => {
    document.title = 'Create widget page';
  }, []);

  const renderCount = (count: number) => {
    return <span className="badge">{count}</span>;
  };

  const handleNextPage = () => {
    setPage(current => current + 1);
  };

  const handlePreviousPage = () => {
    setPage(current => Math.max(0, current - 1));
  };

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    if (draft.trim().length === 0) {
      return;
    }
    setDraft('');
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
    <div className="create-widget-page">
      <PageContent>
        <PageHeader title="Page header" />
        <PageBreadcrumbs title="Page breadcrumbs" />
        <WidgetFilters />
        <WidgetBulkActions />
        {items.map(item => (
          <WidgetOverview key={item.id} item={item} />
        ))}
        <WidgetToolbar />
        <WidgetEmptyState label="Widget empty state" />
        <Pagination variant="ghost" />
        <UserAvatar title="User avatar" />
        <JsonViewer title="Json viewer" />
        {renderCount(3)}
        <button type="button" onClick={handleNextPage}>Next</button>
        <button type="button" onClick={handleRetry}>Retry ({attempts})</button>
      </PageContent>
    </div>
  );
}
