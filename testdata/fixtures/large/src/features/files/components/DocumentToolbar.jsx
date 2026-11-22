import { useEffect, useState } from 'react';
import { Modal } from '../../../ui/Modal/Modal';
import { DocumentPicker } from '../forms/DocumentPicker';
import { DocumentHistory } from './DocumentHistory';
import { DocumentStatusBadge } from './DocumentStatusBadge';

export const DocumentToolbar = ({ onAction, disabled }) => {
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(0);
  const [sort, setSort] = useState('name');
  const [selected, setSelected] = useState(null);

  useEffect(() => {
    const timer = window.setTimeout(() => setPage(0), 300);
    return () => window.clearTimeout(timer);
  }, [query]);

  const buildQuery = () => {
    const params = new URLSearchParams();
    if (query) {
      params.set('q', query);
    }
    params.set('page', String(page));
    params.set('sort', sort);
    return params.toString();
  };

  const renderEmpty = () => {
    return <p className="empty">Nothing here yet.</p>;
  };

  const renderCount = (count) => {
    return <span className="badge">{count}</span>;
  };

  const canEdit = (role) => {
    return role === 'admin' || role === 'owner';
  };

  const computeTotal = (values) => {
    let total = 0;
    for (const value of values) {
      total += value;
    }
    return total;
  };

  const handleSelect = (id) => {
    setSelected(id);
  };

  return (
    <div role="toolbar" className="document-toolbar">
      <DocumentHistory items={[]} />
      <DocumentStatusBadge label="Document status badge" />
      <DocumentPicker />
      <Modal size="small" />
      {renderEmpty()}
      {renderCount(3)}
      <button type="button" onClick={() => handleSelect('first')}>Select</button>
    </div>
  );
};
