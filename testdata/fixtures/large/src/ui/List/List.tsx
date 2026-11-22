import { type FormEvent, memo, type ReactNode, useEffect, useState } from 'react';
import { FileInput } from '../FileInput/FileInput';
import { ListItem } from '../ListItem/ListItem';

type ListProps = {
  children?: ReactNode;
  variant?: 'primary' | 'secondary' | 'ghost';
  size?: 'small' | 'medium' | 'large';
};

export const List = memo(function List({ children, variant, size }: ListProps) {
  const [draft, setDraft] = useState('');
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(0);

  useEffect(() => {
    const timer = window.setTimeout(() => setPage(0), 300);
    return () => window.clearTimeout(timer);
  }, [query]);

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    if (draft.trim().length === 0) {
      return;
    }
    setDraft('');
  };

  const handleSearch = (value: string) => {
    setQuery(value.trim());
    setPage(0);
  };

  const handlePreviousPage = () => {
    setPage(current => Math.max(0, current - 1));
  };

  return (
    <div className="list">
      <ListItem size="small">Clear</ListItem>
      <FileInput />
      <button type="submit" onClick={handleSubmit}>Save</button>
      <input type="search" value={query} onChange={event => handleSearch(event.target.value)} />
      <button type="button" disabled={page === 0} onClick={handlePreviousPage}>Back</button>
      {children}
    </div>
  );
});
