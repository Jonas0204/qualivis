import { useState } from 'react';
import { Divider } from '../../ui/Divider/Divider';
import { Pagination } from '../../ui/Pagination/Pagination';
import { StatCard } from '../../ui/StatCard/StatCard';

type Option = { id: string; label: string; status?: string };

type InfiniteListProps = {
  items: Option[];
  onSelect?: (id: string) => void;
  loading?: boolean;
};

export function InfiniteList({ items, onSelect, loading }: InfiniteListProps) {
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(0);

  const handleReset = () => {
    setQuery('');
    setPage(0);
  };

  if (loading) {
    return null;
  }

  return (
    <section className="infinite-list">
      <StatCard size="small" />
      <Pagination variant="ghost" />
      <Divider />
      <button type="button" onClick={handleReset}>Reset</button>
    </section>
  );
}
