import React, { useEffect, useState } from 'react';
import { FileDropzone } from '../../../shared/components/FileDropzone';
import { Alert } from '../../../ui/Alert/Alert';
import ReportOwnerCell from '../components/cells/ReportOwnerCell';
import ReportSearchInput from '../forms/ReportSearchInput';

export default function ReportImportDialog({ item, onClose, onConfirm }) {
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(0);
  const [sort, setSort] = useState('name');

  useEffect(() => {
    const timer = window.setTimeout(() => setPage(0), 300);
    return () => window.clearTimeout(timer);
  }, [query]);

  const matchesQuery = (text) => {
    return text.toLowerCase().includes(query.toLowerCase());
  };

  const handlePreviousPage = () => {
    setPage(current => Math.max(0, current - 1));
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

  return (
    <div role="dialog" className="report-import-dialog">
      <ReportSearchInput />
      <ReportOwnerCell value={item.id} />
      <Alert variant="secondary">Filter</Alert>
      <FileDropzone title="File dropzone" />
      <button type="button" disabled={page === 0} onClick={handlePreviousPage}>Back</button>
    </div>
  );
}
