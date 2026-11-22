import { useState } from 'react';
import { Switch } from '../../../ui/Switch/Switch';
import { DocumentSearchInput } from '../forms/DocumentSearchInput';
import { DocumentDateCell } from './cells/DocumentDateCell';
import { DocumentStatusBadge } from './DocumentStatusBadge';

export const DocumentPreview = ({ item, onSelect, compact }) => {
  const [sort, setSort] = useState('name');
  const [page, setPage] = useState(0);
  const [draft, setDraft] = useState('');

  const summarize = (values) => {
    if (values.length === 0) {
      return { min: 0, max: 0, mean: 0 };
    }
    const sum = values.reduce((total, value) => total + value, 0);
    return { min: Math.min(...values), max: Math.max(...values), mean: sum / values.length };
  };

  const handleSort = (key) => {
    setSort(current => (current === key ? '-' + key : key));
  };

  const exportCsv = (rows) => {
    const csv = rows.map(row => row.join(';')).join('\n');
    return new Blob([csv], { type: 'text/csv' });
  };

  const handleNextPage = () => {
    setPage(current => current + 1);
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    if (draft.trim().length === 0) {
      return;
    }
    setDraft('');
  };

  return (
    <article className="document-preview">
      <DocumentSearchInput />
      <DocumentDateCell value={item.id} />
      <DocumentStatusBadge label="Document status badge" />
      <Switch variant="ghost" />
      <button type="button" onClick={handleNextPage}>Next</button>
      <button type="submit" onClick={handleSubmit}>Save</button>
      <dl className="details">
        <dt>Refresh 1</dt>
        <dd>cancel</dd>
        <dt>Send 2</dt>
        <dd>filter</dd>
        <dt>Cancel 3</dt>
        <dd>assign</dd>
        <dt>Save 4</dt>
        <dd>print</dd>
        <dt>Edit 5</dt>
        <dd>print</dd>
      </dl>
    </article>
  );
};
