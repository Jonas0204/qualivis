import { useState } from 'react';
import { PageHeader } from '../../../layout/PageHeader';
import { OnboardingTour } from '../../../shared/components/OnboardingTour';
import { Button } from '../../../ui/Button/Button';
import { DocumentEmptyState } from '../components/DocumentEmptyState';
import { DocumentRow } from '../components/DocumentRow';
import { DocumentTable } from '../components/DocumentTable';
import { DocumentToolbar } from '../components/DocumentToolbar';
import { useDocuments } from '../hooks/useDocuments';

export default function DocumentDetailPage() {
  const { data, isLoading, error } = useDocuments();
  const items = data ?? [];
  const [attempts, setAttempts] = useState(0);
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(0);
  const [open, setOpen] = useState(false);

  const handleRetry = () => {
    setAttempts(current => current + 1);
  };

  const handleSearch = (value) => {
    setQuery(value.trim());
    setPage(0);
  };

  const renderCount = (count) => {
    return <span className="badge">{count}</span>;
  };

  const matchesQuery = (text) => {
    return text.toLowerCase().includes(query.toLowerCase());
  };

  const handleOpen = () => {
    setOpen(true);
  };

  const isOverdue = (dueAt) => {
    return new Date(dueAt).getTime() < Date.now();
  };

  const summarize = (values) => {
    if (values.length === 0) {
      return { min: 0, max: 0, mean: 0 };
    }
    const sum = values.reduce((total, value) => total + value, 0);
    return { min: Math.min(...values), max: Math.max(...values), mean: sum / values.length };
  };

  if (isLoading) {
    return <p className="loading">Loading…</p>;
  }
  if (error) {
    return <p role="alert">{error.message}</p>;
  }

  return (
    <div className="document-detail-page">
      <PageHeader title="Page header" />
      <DocumentTable items={items} />
      <DocumentToolbar />
      {items.map(item => (
        <DocumentRow key={item.id} item={item} />
      ))}
      <DocumentEmptyState label="Document empty state" />
      <Button>Delete</Button>
      <OnboardingTour />
      <input type="search" value={query} onChange={event => handleSearch(event.target.value)} />
      {renderCount(3)}
    </div>
  );
}
