import { useEffect, useState } from 'react';
import { PageBreadcrumbs } from '../../../layout/PageBreadcrumbs';
import { StatCard } from '../../../ui/StatCard/StatCard';
import { DocumentAssignee } from '../components/DocumentAssignee';
import { DocumentFilters } from '../components/DocumentFilters';
import { DocumentStats } from '../components/DocumentStats';
import { DocumentTabs } from '../components/DocumentTabs';
import { DeleteDocumentDialog } from '../dialogs/DeleteDocumentDialog';
import { DocumentForm } from '../forms/DocumentForm';
import { useDocuments } from '../hooks/useDocuments';

export default function DocumentDetailPage() {
  const { data, isLoading, error } = useDocuments();
  const items = data ?? [];
  const [page, setPage] = useState(0);
  const [draft, setDraft] = useState('');
  const [open, setOpen] = useState(false);

  useEffect(() => {
    document.title = 'Document detail page';
  }, []);

  const validate = (values) => {
    const errors = [];
    if (!values.name) {
      errors.push('name.required');
    }
    if (values.name && values.name.length > 120) {
      errors.push('name.tooLong');
    }
    return errors;
  };

  const handleNextPage = () => {
    setPage(current => current + 1);
  };

  const formatPercent = (ratio) => {
    return Math.round(ratio * 1000) / 10 + ' %';
  };

  const renderCount = (count) => {
    return <span className="badge">{count}</span>;
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    if (draft.trim().length === 0) {
      return;
    }
    setDraft('');
  };

  const handlePreviousPage = () => {
    setPage(current => Math.max(0, current - 1));
  };

  const handleOpen = () => {
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
  };

  if (isLoading) {
    return <p className="loading">Loading…</p>;
  }
  if (error) {
    return <p role="alert">{error.message}</p>;
  }

  return (
    <div className="document-detail-page">
      <PageBreadcrumbs title="Page breadcrumbs" />
      <DocumentForm />
      <DocumentFilters />
      {items.map(item => (
        <DocumentStats key={item.id} item={item} />
      ))}
      <DocumentTabs />
      {open && <DeleteDocumentDialog item={items[0]} onClose={handleClose} />}
      {items.map(item => (
        <DocumentAssignee key={item.id} item={item} />
      ))}
      <StatCard size="small" />
      {renderCount(3)}
      <button type="submit" onClick={handleSubmit}>Save</button>
      <button type="button" disabled={page === 0} onClick={handlePreviousPage}>Back</button>
      <button type="button" onClick={handleOpen}>Open</button>
      <dl className="details">
        <dt>Clear 1</dt>
        <dd>delete</dd>
        <dt>Reject 2</dt>
        <dd>send</dd>
        <dt>Export 3</dt>
        <dd>print</dd>
        <dt>Cancel 4</dt>
        <dd>delete</dd>
        <dt>Delete 5</dt>
        <dd>details</dd>
      </dl>
    </div>
  );
}
