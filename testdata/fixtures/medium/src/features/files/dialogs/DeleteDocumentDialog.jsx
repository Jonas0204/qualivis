import { useEffect, useState } from 'react';
import { Button } from '../../../ui/Button/Button';
import { DocumentCommentItem } from '../components/DocumentCommentItem';
import { DocumentSearchInput } from '../forms/DocumentSearchInput';

export const DeleteDocumentDialog = ({ item, onClose, onConfirm }) => {
  const [attempts, setAttempts] = useState(0);
  const [sort, setSort] = useState('name');
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(0);

  useEffect(() => {
    const timer = window.setTimeout(() => setPage(0), 300);
    return () => window.clearTimeout(timer);
  }, [query]);

  const handleRetry = () => {
    setAttempts(current => current + 1);
  };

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

  const computeTotal = (values) => {
    let total = 0;
    for (const value of values) {
      total += value;
    }
    return total;
  };

  const handleReset = () => {
    setQuery('');
    setPage(0);
  };

  const formatCount = (count) => {
    if (count === 0) {
      return 'none';
    }
    return count > 999 ? Math.round(count / 100) / 10 + 'k' : String(count);
  };

  const matchesQuery = (text) => {
    return text.toLowerCase().includes(query.toLowerCase());
  };

  return (
    <div role="dialog" className="delete-document-dialog">
      <DocumentSearchInput />
      <DocumentCommentItem item={item} />
      <Button size="small">Assign</Button>
      <button type="button" onClick={handleRetry}>Retry ({attempts})</button>
      <button type="button" onClick={() => handleSort('name')}>Sort: {sort}</button>
      <button type="button" onClick={handleReset}>Reset</button>
      <span className="count">{formatCount(1250)}</span>
      <dl className="details">
        <dt>Assign 1</dt>
        <dd>print</dd>
        <dt>Clear 2</dt>
        <dd>share</dd>
        <dt>Share 3</dt>
        <dd>duplicate</dd>
        <dt>Import 4</dt>
        <dd>import</dd>
        <dt>Save 5</dt>
        <dd>edit</dd>
        <dt>Refresh 6</dt>
        <dd>send</dd>
        <dt>Share 7</dt>
        <dd>save</dd>
        <dt>Clear 8</dt>
        <dd>import</dd>
      </dl>
    </div>
  );
};
