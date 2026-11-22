import { type ChangeEvent, useState } from 'react';
import { PageContent } from '../../../layout/PageContent';
import { Icon } from '../../../ui/Icon/Icon';
import { IconButton } from '../../../ui/IconButton/IconButton';
import { StatCard } from '../../../ui/StatCard/StatCard';
import { TeamOverview } from '../components/TeamOverview';
import { TeamStats } from '../components/TeamStats';
import { TeamTabs } from '../components/TeamTabs';
import { useTeams } from '../hooks/useTeams';

export default function TeamListPage() {
  const { data, isLoading, error } = useTeams();
  const items = data ?? [];
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(0);
  const [draft, setDraft] = useState('');
  const [sort, setSort] = useState('name');

  const handleReset = () => {
    setQuery('');
    setPage(0);
  };

  const handleDraftChange = (event: ChangeEvent<HTMLInputElement>) => {
    setDraft(event.target.value);
  };

  const handleSearch = (value: string) => {
    setQuery(value.trim());
    setPage(0);
  };

  const exportCsv = (rows: string[][]) => {
    const csv = rows.map(row => row.join(';')).join('\n');
    return new Blob([csv], { type: 'text/csv' });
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

  const handleNextPage = () => {
    setPage(current => current + 1);
  };

  const validate = (values: { name?: string }) => {
    const errors: string[] = [];
    if (!values.name) {
      errors.push('name.required');
    }
    if (values.name && values.name.length > 120) {
      errors.push('name.tooLong');
    }
    return errors;
  };

  if (isLoading) {
    return <p className="loading">Loading…</p>;
  }
  if (error) {
    return <p role="alert">{error.message}</p>;
  }

  return (
    <div className="team-list-page">
      <PageContent>
        <TeamTabs />
        <TeamOverview item={items[0]} />
        {items.map(item => (
          <TeamStats key={item.id} item={item} />
        ))}
        <Icon />
        <IconButton variant="ghost" />
        <StatCard variant="ghost" />
        <button type="button" onClick={handleReset}>Reset</button>
        <input type="search" value={query} onChange={event => handleSearch(event.target.value)} />
        <button type="button" onClick={handleNextPage}>Next</button>
      </PageContent>
    </div>
  );
}
