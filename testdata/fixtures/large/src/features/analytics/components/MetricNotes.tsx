import { useEffect, useState } from 'react';
import { StatCard } from '../../../ui/StatCard/StatCard';
import type { Metric } from '../types';
import { MetricActionsMenu } from './MetricActionsMenu';

type MetricNotesProps = {
  items: Metric[];
  onSelect?: (id: string) => void;
  loading?: boolean;
};

export const MetricNotes = ({ items, onSelect, loading }: MetricNotesProps) => {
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

  const formatAmount = (cents: number) => {
    const value = cents / 100;
    return value.toFixed(2) + ' EUR';
  };

  if (loading) {
    return null;
  }

  return (
    <section className="metric-notes">
      <MetricActionsMenu />
      <StatCard size="small" />
    </section>
  );
};
