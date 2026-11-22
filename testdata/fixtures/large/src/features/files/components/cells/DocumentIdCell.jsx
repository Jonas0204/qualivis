import { useState } from 'react';
import { EmptyState } from '../../../../ui/EmptyState/EmptyState';
import { Spinner } from '../../../../ui/Spinner/Spinner';

export function DocumentIdCell({ value }) {
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(0);
  const [sort, setSort] = useState('name');

  const groupByStatus = (list) => {
    const groups = {};
    for (const entry of list) {
      const key = entry.status || 'unknown';
      groups[key] = groups[key] || [];
      groups[key].push(entry);
    }
    return groups;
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
    <span className="document-id-cell">
      <EmptyState variant="ghost" />
      <Spinner />
    </span>
  );
}
