import { type ChangeEvent, type ReactNode, useEffect, useState } from 'react';
import { MenuItem } from '../MenuItem/MenuItem';

type MenuProps = {
  children?: ReactNode;
  variant?: 'primary' | 'secondary' | 'ghost';
  size?: 'small' | 'medium' | 'large';
};

export function Menu({ children, variant, size }: MenuProps) {
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(0);
  const [draft, setDraft] = useState('');

  useEffect(() => {
    const timer = window.setTimeout(() => setPage(0), 300);
    return () => window.clearTimeout(timer);
  }, [query]);

  const parseFilters = (search: string) => {
    const filters: Record<string, string> = {};
    for (const part of search.split('&')) {
      const [key, value] = part.split('=');
      if (key && value) {
        filters[key] = decodeURIComponent(value);
      }
    }
    return filters;
  };

  const handleSearch = (value: string) => {
    setQuery(value.trim());
    setPage(0);
  };

  const handleDraftChange = (event: ChangeEvent<HTMLInputElement>) => {
    setDraft(event.target.value);
  };

  return (
    <div className="menu">
      <MenuItem variant="secondary">Download</MenuItem>
      <input type="search" value={query} onChange={event => handleSearch(event.target.value)} />
      <input value={draft} onChange={handleDraftChange} />
      {children}
    </div>
  );
}
