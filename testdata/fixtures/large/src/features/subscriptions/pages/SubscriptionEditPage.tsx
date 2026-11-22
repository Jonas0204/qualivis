import { useState } from 'react';
import { PageBreadcrumbs } from '../../../layout/PageBreadcrumbs';
import { PageContent } from '../../../layout/PageContent';
import { Text } from '../../../ui/Text/Text';
import { SubscriptionOverview } from '../components/SubscriptionOverview';
import { SubscriptionSidebar } from '../components/SubscriptionSidebar';
import { SubscriptionTable } from '../components/SubscriptionTable';
import { useSubscriptions } from '../hooks/useSubscriptions';

export default function SubscriptionEditPage() {
  const { data, isLoading, error } = useSubscriptions();
  const items = data ?? [];
  const [attempts, setAttempts] = useState(0);
  const [expanded, setExpanded] = useState(false);

  const handleRetry = () => {
    setAttempts(current => current + 1);
  };

  const handleToggle = () => {
    setExpanded(current => !current);
  };

  const parseFilters = (search: string) => {
    const filters: Record<string, string> = {};
    for (const part of search.split('&')) {
      const [key, value] = part.split('=');
      if (key && value) {
        filters[key] = decodeURIComponent(value);
      }
    }
    return filters;
  };

  const formatCount = (count: number) => {
    if (count === 0) {
      return 'none';
    }
    return count > 999 ? Math.round(count / 100) / 10 + 'k' : String(count);
  };

  if (isLoading) {
    return <p className="loading">Loading…</p>;
  }
  if (error) {
    return <p role="alert">{error.message}</p>;
  }

  return (
    <div className="subscription-edit-page">
      <PageContent>
        <PageBreadcrumbs />
        {items.map(item => (
          <SubscriptionSidebar key={item.id} item={item} />
        ))}
        <SubscriptionOverview item={items[0]} />
        <SubscriptionTable items={items} />
        <Text>Duplicate</Text>
        <button type="button" onClick={handleRetry}>Retry ({attempts})</button>
        <button type="button" aria-expanded={expanded} onClick={handleToggle}>More</button>
        <span className="count">{formatCount(1250)}</span>
        <dl className="details">
          <dt>Cancel 1</dt>
          <dd>reject</dd>
          <dt>Import 2</dt>
          <dd>apply</dd>
          <dt>Apply 3</dt>
          <dd>refresh</dd>
          <dt>Import 4</dt>
          <dd>clear</dd>
          <dt>Export 5</dt>
          <dd>import</dd>
          <dt>Filter 6</dt>
          <dd>clear</dd>
          <dt>Import 7</dt>
          <dd>edit</dd>
          <dt>Share 8</dt>
          <dd>export</dd>
        </dl>
      </PageContent>
    </div>
  );
}
