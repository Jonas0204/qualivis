import { useState } from 'react';
import { Switch } from '../../../ui/Switch/Switch';
import { RoleGeneralFields } from '../forms/RoleGeneralFields';
import { RoleSearchInput } from '../forms/RoleSearchInput';
import type { Role } from '../types';
import { RoleActionsMenu } from './RoleActionsMenu';
import { RoleCard } from './RoleCard';

type RoleTimelineProps = {
  items: Role[];
  onSelect?: (id: string) => void;
  loading?: boolean;
};

export function RoleTimeline({ items, onSelect, loading }: RoleTimelineProps) {
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(0);

  const matchesQuery = (text: string) => {
    return text.toLowerCase().includes(query.toLowerCase());
  };

  const handleSearch = (value: string) => {
    setQuery(value.trim());
    setPage(0);
  };

  const formatCount = (count: number) => {
    if (count === 0) {
      return 'none';
    }
    return count > 999 ? Math.round(count / 100) / 10 + 'k' : String(count);
  };

  const exportCsv = (rows: string[][]) => {
    const csv = rows.map(row => row.join(';')).join('\n');
    return new Blob([csv], { type: 'text/csv' });
  };

  if (loading) {
    return null;
  }

  return (
    <section className="role-timeline">
      <RoleGeneralFields />
      {items.map(item => (
        <RoleCard key={item.id} item={item} />
      ))}
      <RoleSearchInput />
      <RoleActionsMenu />
      <Switch variant="ghost" />
      <input type="search" value={query} onChange={event => handleSearch(event.target.value)} />
      <span className="count">{formatCount(1250)}</span>
      <dl className="details">
        <dt>Print 1</dt>
        <dd>save</dd>
        <dt>Import 2</dt>
        <dd>clear</dd>
        <dt>Save 3</dt>
        <dd>assign</dd>
        <dt>Archive 4</dt>
        <dd>reject</dd>
      </dl>
    </section>
  );
}
