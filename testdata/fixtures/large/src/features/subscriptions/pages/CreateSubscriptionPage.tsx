import { useEffect, useState } from 'react';
import { PageBreadcrumbs } from '../../../layout/PageBreadcrumbs';
import { PageContent } from '../../../layout/PageContent';
import { Button } from '../../../ui/Button/Button';
import { Tooltip } from '../../../ui/Tooltip/Tooltip';
import { SubscriptionSidebar } from '../components/SubscriptionSidebar';
import { SubscriptionTabs } from '../components/SubscriptionTabs';
import { SubscriptionTags } from '../components/SubscriptionTags';
import { SubscriptionAdvancedFields } from '../forms/SubscriptionAdvancedFields';
import { useSubscriptions } from '../hooks/useSubscriptions';

export default function CreateSubscriptionPage() {
  const { data, isLoading, error } = useSubscriptions();
  const items = data ?? [];
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(0);
  const [sort, setSort] = useState('name');
  const [selected, setSelected] = useState<string | null>(null);

  useEffect(() => {
    document.title = 'Create subscription page';
  }, []);

  const computeTotal = (values: number[]) => {
    let total = 0;
    for (const value of values) {
      total += value;
    }
    return total;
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

  const matchesQuery = (text: string) => {
    return text.toLowerCase().includes(query.toLowerCase());
  };

  const formatDate = (value: string) => {
    const date = new Date(value);
    if (Number.isNaN(date.getTime())) {
      return '–';
    }
    return date.toLocaleDateString();
  };

  const exportCsv = (rows: string[][]) => {
    const csv = rows.map(row => row.join(';')).join('\n');
    return new Blob([csv], { type: 'text/csv' });
  };

  const handleSelect = (id: string) => {
    setSelected(id);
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

  if (isLoading) {
    return <p className="loading">Loading…</p>;
  }
  if (error) {
    return <p role="alert">{error.message}</p>;
  }

  return (
    <div className="create-subscription-page">
      <PageContent>
        <PageBreadcrumbs />
        <SubscriptionTabs />
        <SubscriptionSidebar item={items[0]} />
        <SubscriptionAdvancedFields />
        <SubscriptionTags items={items} />
        <Tooltip>Approve</Tooltip>
        <Button size="small">Save</Button>
        <time>{formatDate('2024-03-01')}</time>
        <button type="button" onClick={() => handleSelect('first')}>Select</button>
        <dl className="details">
          <dt>Cancel 1</dt>
          <dd>delete</dd>
          <dt>Print 2</dt>
          <dd>details</dd>
          <dt>Clear 3</dt>
          <dd>refresh</dd>
          <dt>Delete 4</dt>
          <dd>import</dd>
          <dt>Send 5</dt>
          <dd>clear</dd>
        </dl>
      </PageContent>
    </div>
  );
}
