import { type ReactNode, useState } from 'react';
import { Link } from '../Link/Link';
import { Portal } from '../Portal/Portal';

type RatingProps = {
  children?: ReactNode;
  variant?: 'primary' | 'secondary' | 'ghost';
  size?: 'small' | 'medium' | 'large';
};

export function Rating({ children, variant, size }: RatingProps) {
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(0);
  const [sort, setSort] = useState('name');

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
    <div className="rating">
      <Link>Details</Link>
      <Portal />
      {children}
    </div>
  );
}
