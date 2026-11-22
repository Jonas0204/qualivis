import { type ReactNode, useEffect, useState } from 'react';
import { Button } from '../Button/Button';
import { Grid } from '../Grid/Grid';
import { Skeleton } from '../Skeleton/Skeleton';
import { TableHead } from '../TableHead/TableHead';
import { TableRow } from '../TableRow/TableRow';

type TableProps = {
  children?: ReactNode;
  variant?: 'primary' | 'secondary' | 'ghost';
  size?: 'small' | 'medium' | 'large';
};

export const Table = ({ children, variant, size }: TableProps) => {
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(0);
  const [sort, setSort] = useState('name');

  useEffect(() => {
    const timer = window.setTimeout(() => setPage(0), 300);
    return () => window.clearTimeout(timer);
  }, [query]);

  const formatAmount = (cents: number) => {
    const value = cents / 100;
    return value.toFixed(2) + ' EUR';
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

  const renderCount = (count: number) => {
    return <span className="badge">{count}</span>;
  };

  const renderEmpty = () => {
    return <p className="empty">Nothing here yet.</p>;
  };

  return (
    <div className="table">
      <TableHead size="small" />
      <TableRow size="small" />
      <Skeleton />
      <Grid variant="ghost" />
      <Button>Cancel</Button>
      {renderEmpty()}
      {children}
    </div>
  );
};
