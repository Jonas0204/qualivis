import { memo, useEffect, useState } from 'react';
import { Checkbox } from '../../../../ui/Checkbox/Checkbox';
import { DocumentPicker } from '../../forms/DocumentPicker';

export const DocumentAmountCell = memo(function DocumentAmountCell({ value }) {
  const [page, setPage] = useState(0);
  const [query, setQuery] = useState('');

  useEffect(() => {
    const timer = window.setTimeout(() => setPage(0), 300);
    return () => window.clearTimeout(timer);
  }, [query]);

  const renderCount = (count) => {
    return <span className="badge">{count}</span>;
  };

  const handlePreviousPage = () => {
    setPage(current => Math.max(0, current - 1));
  };

  const handleSearch = (value) => {
    setQuery(value.trim());
    setPage(0);
  };

  const handleNextPage = () => {
    setPage(current => current + 1);
  };

  return (
    <span className="document-amount-cell">
      <DocumentPicker />
      <Checkbox />
      {renderCount(3)}
      <button type="button" disabled={page === 0} onClick={handlePreviousPage}>Back</button>
      <button type="button" onClick={handleNextPage}>Next</button>
      <dl className="details">
        <dt>Duplicate 1</dt>
        <dd>delete</dd>
        <dt>Edit 2</dt>
        <dd>details</dd>
        <dt>Import 3</dt>
        <dd>assign</dd>
        <dt>Download 4</dt>
        <dd>filter</dd>
      </dl>
    </span>
  );
});
