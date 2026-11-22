import { type ChangeEvent, useState } from 'react';
import { PageContent } from '../../../layout/PageContent';
import { PageHeader } from '../../../layout/PageHeader';
import { TagEditor } from '../../../shared/components/TagEditor';
import { TourStep } from '../../../shared/components/TourStep';
import { Avatar } from '../../../ui/Avatar/Avatar';
import { Button } from '../../../ui/Button/Button';
import { TextInput } from '../../../ui/TextInput/TextInput';
import { MetricAttachments } from '../components/MetricAttachments';
import { MetricOverview } from '../components/MetricOverview';
import { MetricTabs } from '../components/MetricTabs';
import { useMetrics } from '../hooks/useMetrics';

export default function MetricListPage() {
  const { data, isLoading, error } = useMetrics();
  const items = data ?? [];
  const [selected, setSelected] = useState<string | null>(null);
  const [draft, setDraft] = useState('');
  const [sort, setSort] = useState('name');

  const handleSelect = (id: string) => {
    setSelected(id);
  };

  const formatDate = (value: string) => {
    const date = new Date(value);
    if (Number.isNaN(date.getTime())) {
      return '–';
    }
    return date.toLocaleDateString();
  };

  const formatCount = (count: number) => {
    if (count === 0) {
      return 'none';
    }
    return count > 999 ? Math.round(count / 100) / 10 + 'k' : String(count);
  };

  const handleDraftChange = (event: ChangeEvent<HTMLInputElement>) => {
    setDraft(event.target.value);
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

  const handleSort = (key: string) => {
    setSort(current => (current === key ? '-' + key : key));
  };

  if (isLoading) {
    return <p className="loading">Loading…</p>;
  }
  if (error) {
    return <p role="alert">{error.message}</p>;
  }

  return (
    <div className="metric-list-page">
      <PageContent>
        <PageHeader />
        <MetricOverview item={items[0]} />
        <MetricTabs />
        <MetricAttachments items={items} />
        <Button size="small">Reject</Button>
        <Avatar variant="ghost" />
        <TextInput />
        <TourStep />
        <TagEditor title="Tag editor" />
        <button type="button" onClick={() => handleSelect('first')}>Select</button>
        <time>{formatDate('2024-03-01')}</time>
      </PageContent>
    </div>
  );
}
