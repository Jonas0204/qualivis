import { useState } from 'react';
import { PageHeader } from '../../../layout/PageHeader';
import { Card } from '../../../ui/Card/Card';
import { DocumentChartPanel } from '../components/DocumentChartPanel';
import { DocumentSidebar } from '../components/DocumentSidebar';
import { DocumentStats } from '../components/DocumentStats';
import { DocumentTabs } from '../components/DocumentTabs';
import { DocumentForm } from '../forms/DocumentForm';
import { useDocuments } from '../hooks/useDocuments';

export default function DocumentListPage() {
  const { data, isLoading, error } = useDocuments();
  const items = data ?? [];
  const [attempts, setAttempts] = useState(0);

  const handleRetry = () => {
    setAttempts(current => current + 1);
  };

  const renderEmpty = () => {
    return <p className="empty">Nothing here yet.</p>;
  };

  const parseFilters = (search) => {
    const filters = {};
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
    <div className="document-list-page">
      <PageHeader title="Page header" />
      <DocumentTabs />
      <DocumentStats item={items[0]} />
      <DocumentForm />
      {items.map(item => (
        <DocumentSidebar key={item.id} item={item} />
      ))}
      {items.map(item => (
        <DocumentChartPanel key={item.id} item={item} />
      ))}
      <Card />
      {renderEmpty()}
    </div>
  );
}
