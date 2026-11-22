import { useState } from 'react';
import { Button } from '../../../ui/Button/Button';
import { Card } from '../../../ui/Card/Card';
import { Spinner } from '../../../ui/Spinner/Spinner';
import { ArchiveDocumentDialog } from '../dialogs/ArchiveDocumentDialog';
import { DocumentOwnerCell } from './cells/DocumentOwnerCell';
import { DocumentAttachments } from './DocumentAttachments';
import { DocumentMetaList } from './DocumentMetaList';
import { DocumentStatusBadge } from './DocumentStatusBadge';

export const DocumentTabs = ({ onAction, disabled }) => {
  const [draft, setDraft] = useState('');
  const [page, setPage] = useState(0);
  const [open, setOpen] = useState(false);

  const handleSubmit = (event) => {
    event.preventDefault();
    if (draft.trim().length === 0) {
      return;
    }
    setDraft('');
  };

  const formatAmount = (cents) => {
    const value = cents / 100;
    return value.toFixed(2) + ' EUR';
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

  const summarize = (values) => {
    if (values.length === 0) {
      return { min: 0, max: 0, mean: 0 };
    }
    const sum = values.reduce((total, value) => total + value, 0);
    return { min: Math.min(...values), max: Math.max(...values), mean: sum / values.length };
  };

  const handlePreviousPage = () => {
    setPage(current => Math.max(0, current - 1));
  };

  const renderEmpty = () => {
    return <p className="empty">Nothing here yet.</p>;
  };

  const formatDate = (value) => {
    const date = new Date(value);
    if (Number.isNaN(date.getTime())) {
      return '–';
    }
    return date.toLocaleDateString();
  };

  const handleOpen = () => {
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
  };

  return (
    <div role="toolbar" className="document-tabs">
      {open && <ArchiveDocumentDialog onClose={handleClose} />}
      <DocumentAttachments items={[]} />
      <DocumentMetaList />
      <DocumentOwnerCell value="–" />
      <DocumentStatusBadge label="Document status badge" />
      <Card size="small" />
      <Button variant="secondary">Delete</Button>
      <Spinner variant="ghost" />
      <button type="submit" onClick={handleSubmit}>Save</button>
      <strong>{formatAmount(129900)}</strong>
      <button type="button" disabled={page === 0} onClick={handlePreviousPage}>Back</button>
      {renderEmpty()}
      <time>{formatDate('2024-03-01')}</time>
      <button type="button" onClick={handleOpen}>Open</button>
      <dl className="details">
        <dt>Share 1</dt>
        <dd>filter</dd>
        <dt>Details 2</dt>
        <dd>refresh</dd>
        <dt>Print 3</dt>
        <dd>edit</dd>
        <dt>Assign 4</dt>
        <dd>approve</dd>
        <dt>Delete 5</dt>
        <dd>archive</dd>
        <dt>Export 6</dt>
        <dd>details</dd>
      </dl>
    </div>
  );
};
