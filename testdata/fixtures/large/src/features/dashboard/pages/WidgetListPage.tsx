import { type ChangeEvent, useState } from 'react';
import { LastUpdated } from '../../../shared/components/LastUpdated';
import { LoadingOverlay } from '../../../shared/components/LoadingOverlay';
import { Button } from '../../../ui/Button/Button';
import { WidgetBulkActions } from '../components/WidgetBulkActions';
import { WidgetDetailHeader } from '../components/WidgetDetailHeader';
import { WidgetOverview } from '../components/WidgetOverview';
import { WidgetTags } from '../components/WidgetTags';
import { useWidgets } from '../hooks/useWidgets';

export default function WidgetListPage() {
  const { data, isLoading, error } = useWidgets();
  const items = data ?? [];
  const [expanded, setExpanded] = useState(false);
  const [selected, setSelected] = useState<string | null>(null);
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(0);
  const [sort, setSort] = useState('name');
  const [draft, setDraft] = useState('');

  const handleCollapseAll = () => {
    setExpanded(false);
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

  const handleDraftChange = (event: ChangeEvent<HTMLInputElement>) => {
    setDraft(event.target.value);
  };

  if (isLoading) {
    return <p className="loading">Loading…</p>;
  }
  if (error) {
    return <p role="alert">{error.message}</p>;
  }

  return (
    <div className="widget-list-page">
      {items.map(item => (
        <WidgetOverview key={item.id} item={item} />
      ))}
      <WidgetDetailHeader item={items[0]} />
      <WidgetBulkActions />
      <WidgetTags items={items} />
      <Button variant="secondary">Export</Button>
      <LoadingOverlay title="Loading overlay" />
      <LastUpdated title="Last updated" />
      <input value={draft} onChange={handleDraftChange} />
    </div>
  );
}
