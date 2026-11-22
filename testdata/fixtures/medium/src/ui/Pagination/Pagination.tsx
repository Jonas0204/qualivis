import { type ReactNode, useEffect, useState } from 'react';
import { Image } from '../Image/Image';
import { Rating } from '../Rating/Rating';

type PaginationProps = {
  children?: ReactNode;
  variant?: 'primary' | 'secondary' | 'ghost';
  size?: 'small' | 'medium' | 'large';
};

export function Pagination({ children, variant, size }: PaginationProps) {
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(0);
  const [sort, setSort] = useState('name');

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

  const handleSearch = (value: string) => {
    setQuery(value.trim());
    setPage(0);
  };

  return (
    <div className="pagination">
      <Image />
      <Rating size="small" />
      <input type="search" value={query} onChange={event => handleSearch(event.target.value)} />
      {children}
    </div>
  );
}
