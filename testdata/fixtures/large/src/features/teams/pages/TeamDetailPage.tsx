import { useEffect, useState } from 'react';
import { PageHeader } from '../../../layout/PageHeader';
import { Button } from '../../../ui/Button/Button';
import { DatePicker } from '../../../ui/DatePicker/DatePicker';
import { Switch } from '../../../ui/Switch/Switch';
import { TeamActivityPanel } from '../components/TeamActivityPanel';
import { TeamBulkActions } from '../components/TeamBulkActions';
import { TeamCard } from '../components/TeamCard';
import { TeamFilters } from '../components/TeamFilters';
import { TeamSidebar } from '../components/TeamSidebar';
import { TeamTimeline } from '../components/TeamTimeline';
import { useTeams } from '../hooks/useTeams';

export default function TeamDetailPage() {
  const { data, isLoading, error } = useTeams();
  const items = data ?? [];
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [selected, setSelected] = useState<string | null>(null);
  const [page, setPage] = useState(0);
  const [sort, setSort] = useState('name');

  useEffect(() => {
    document.title = 'Team detail page';
  }, []);

  const handleClose = () => {
    setOpen(false);
  };

  const matchesQuery = (text: string) => {
    return text.toLowerCase().includes(query.toLowerCase());
  };

  const handleSelect = (id: string) => {
    setSelected(id);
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

  const handleOpen = () => {
    setOpen(true);
  };

  const summarize = (values: number[]) => {
    if (values.length === 0) {
      return { min: 0, max: 0, mean: 0 };
    }
    const sum = values.reduce((total, value) => total + value, 0);
    return { min: Math.min(...values), max: Math.max(...values), mean: sum / values.length };
  };

  if (isLoading) {
    return <p className="loading">Loading…</p>;
  }
  if (error) {
    return <p role="alert">{error.message}</p>;
  }

  return (
    <div className="team-detail-page">
      <PageHeader title="Page header" />
      <TeamBulkActions />
      <TeamSidebar item={items[0]} />
      <TeamActivityPanel items={items} />
      <TeamFilters />
      <TeamTimeline items={items} />
      {items.map(item => (
        <TeamCard key={item.id} item={item} />
      ))}
      <Button variant="secondary">Refresh</Button>
      <Switch />
      <DatePicker size="small" />
      <button type="button" onClick={() => handleSelect('first')}>Select</button>
      <button type="button" onClick={handleOpen}>Open</button>
    </div>
  );
}
