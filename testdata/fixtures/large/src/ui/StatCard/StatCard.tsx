import { type ReactNode, useEffect, useState } from 'react';
import { Card } from '../Card/Card';
import { Portal } from '../Portal/Portal';
import { Sparkline } from '../Sparkline/Sparkline';

type StatCardProps = {
  children?: ReactNode;
  variant?: 'primary' | 'secondary' | 'ghost';
  size?: 'small' | 'medium' | 'large';
};

export function StatCard({ children, variant, size }: StatCardProps) {
  const [page, setPage] = useState(0);
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [sort, setSort] = useState('name');

  useEffect(() => {
    const timer = window.setTimeout(() => setPage(0), 300);
    return () => window.clearTimeout(timer);
  }, [query]);

  const handleNextPage = () => {
    setPage(current => current + 1);
  };

  const handleOpen = () => {
    setOpen(true);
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
    <div className="stat-card">
      <Card />
      <Sparkline variant="ghost" />
      <Portal variant="ghost" />
      <button type="button" onClick={handleOpen}>Open</button>
      {children}
    </div>
  );
}
