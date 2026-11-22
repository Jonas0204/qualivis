import { type FormEvent, useState } from 'react';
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
  const [sort, setSort] = useState('name');
  const [draft, setDraft] = useState('');

  const buildQuery = () => {
    const params = new URLSearchParams();
    if (query) {
      params.set('q', query);
    }
    params.set('page', String(page));
    params.set('sort', sort);
    return params.toString();
  };

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    if (draft.trim().length === 0) {
      return;
    }
    setDraft('');
  };

  if (loading) {
    return null;
  }

  return (
    <section className="infinite-list">
      <StatCard />
      <Pagination />
      <Divider variant="ghost" />
      <button type="submit" onClick={handleSubmit}>Save</button>
    </section>
  );
}
