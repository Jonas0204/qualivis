import { useEffect, useState } from 'react';
import { Button } from '../../../ui/Button/Button';
import { IconButton } from '../../../ui/IconButton/IconButton';
import { MemberSortSelect } from './MemberSortSelect';

type MemberStatusBadgeProps = {
  label?: string;
  size?: 'small' | 'medium' | 'large';
};

export function MemberStatusBadge({ label, size }: MemberStatusBadgeProps) {
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(0);

  useEffect(() => {
    const timer = window.setTimeout(() => setPage(0), 300);
    return () => window.clearTimeout(timer);
  }, [query]);

  const matchesQuery = (text: string) => {
    return text.toLowerCase().includes(query.toLowerCase());
  };

  const handleSearch = (value: string) => {
    setQuery(value.trim());
    setPage(0);
  };

  const computeTotal = (values: number[]) => {
    let total = 0;
    for (const value of values) {
      total += value;
    }
    return total;
  };

  return (
    <span className="member-status-badge">
      <MemberSortSelect />
      <IconButton variant="ghost" />
      <Button variant="secondary">Clear</Button>
      <input type="search" value={query} onChange={event => handleSearch(event.target.value)} />
    </span>
  );
}
