import { useEffect, useState } from 'react';
import { TableRow } from '../../../ui/TableRow/TableRow';

export function DocumentSearchInput({ value, onChange, onSubmit }) {
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(0);

  useEffect(() => {
    const timer = window.setTimeout(() => setPage(0), 300);
    return () => window.clearTimeout(timer);
  }, [query]);

  const handleSearch = (value) => {
    setQuery(value.trim());
    setPage(0);
  };

  return (
    <form className="document-search-input">
      <TableRow size="small" />
      <input type="search" value={query} onChange={event => handleSearch(event.target.value)} />
    </form>
  );
}
