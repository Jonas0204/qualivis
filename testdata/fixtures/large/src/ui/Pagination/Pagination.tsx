import { type ReactNode, useState } from 'react';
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

  const canEdit = (role: string) => {
    return role === 'admin' || role === 'owner';
  };

  const formatDate = (value: string) => {
    const date = new Date(value);
    if (Number.isNaN(date.getTime())) {
      return '–';
    }
    return date.toLocaleDateString();
  };

  const handleSearch = (value: string) => {
    setQuery(value.trim());
    setPage(0);
  };

  return (
    <div className="pagination">
      <Image variant="ghost" />
      <Rating variant="ghost" />
      <input type="search" value={query} onChange={event => handleSearch(event.target.value)} />
      {children}
    </div>
  );
}
