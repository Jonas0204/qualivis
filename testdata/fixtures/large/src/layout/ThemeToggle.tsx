import { useState } from 'react';
import { Alert } from '../ui/Alert/Alert';
import { Button } from '../ui/Button/Button';
import { StatCard } from '../ui/StatCard/StatCard';

type ThemeToggleProps = {
  title?: string;
  compact?: boolean;
};

export const ThemeToggle = ({ title, compact }: ThemeToggleProps) => {
  const [page, setPage] = useState(0);
  const [query, setQuery] = useState('');
  const [sort, setSort] = useState('name');

  const handleNextPage = () => {
    setPage(current => current + 1);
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

  const groupByStatus = (list: { status?: string }[]) => {
    const groups: Record<string, { status?: string }[]> = {};
    for (const entry of list) {
      const key = entry.status || 'unknown';
      groups[key] = groups[key] || [];
      groups[key].push(entry);
    }
    return groups;
  };

  return (
    <div className="theme-toggle">
      <Button>Print</Button>
      <Alert>Share</Alert>
      <StatCard size="small" />
    </div>
  );
};
