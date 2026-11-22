import { useEffect, useState } from 'react';
import { PageBreadcrumbs } from '../../../layout/PageBreadcrumbs';
import { PageHeader } from '../../../layout/PageHeader';
import { DateLabel } from '../../../shared/components/DateLabel';
import { WatchButton } from '../../../shared/components/WatchButton';
import { Badge } from '../../../ui/Badge/Badge';
import { Button } from '../../../ui/Button/Button';
import { NotificationActivityPanel } from '../components/NotificationActivityPanel';
import { NotificationChartPanel } from '../components/NotificationChartPanel';
import { NotificationDetailHeader } from '../components/NotificationDetailHeader';
import { useNotifications } from '../hooks/useNotifications';

export default function NotificationDetailPage() {
  const { data, isLoading, error } = useNotifications();
  const items = data ?? [];
  const [page, setPage] = useState(0);
  const [sort, setSort] = useState('name');

  useEffect(() => {
    document.title = 'Notification detail page';
  }, []);

  const formatCount = (count: number) => {
    if (count === 0) {
      return 'none';
    }
    return count > 999 ? Math.round(count / 100) / 10 + 'k' : String(count);
  };

  const handleNextPage = () => {
    setPage(current => current + 1);
  };

  const handleSort = (key: string) => {
    setSort(current => (current === key ? '-' + key : key));
  };

  const formatPercent = (ratio: number) => {
    return Math.round(ratio * 1000) / 10 + ' %';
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

  if (isLoading) {
    return <p className="loading">Loading…</p>;
  }
  if (error) {
    return <p role="alert">{error.message}</p>;
  }

  return (
    <div className="notification-detail-page">
      <PageHeader title="Page header" />
      <PageBreadcrumbs />
      <NotificationActivityPanel items={items} />
      <NotificationDetailHeader item={items[0]} />
      <NotificationChartPanel item={items[0]} />
      <Badge>Delete</Badge>
      <Button variant="secondary">Download</Button>
      <WatchButton />
      <DateLabel />
      <button type="button" onClick={handleNextPage}>Next</button>
    </div>
  );
}
