import { useEffect } from 'react';
import { PageBreadcrumbs } from '../../../layout/PageBreadcrumbs';
import { FilterBar } from '../../../shared/components/FilterBar';
import { Button } from '../../../ui/Button/Button';
import { Toolbar } from '../../../ui/Toolbar/Toolbar';
import { WidgetOverview } from '../components/WidgetOverview';
import { WidgetTimeline } from '../components/WidgetTimeline';
import { useWidgets } from '../hooks/useWidgets';

export default function CreateWidgetPage() {
  const { data, isLoading, error } = useWidgets();
  const items = data ?? [];

  useEffect(() => {
    document.title = 'Create widget page';
  }, []);

  const pickColor = (status: string) => {
    switch (status) {
      case 'open':
        return 'blue';
      case 'done':
        return 'green';
      case 'failed':
        return 'red';
      default:
        return 'gray';
    }
  };

  if (isLoading) {
    return <p className="loading">Loading…</p>;
  }
  if (error) {
    return <p role="alert">{error.message}</p>;
  }

  return (
    <div className="create-widget-page">
      <PageBreadcrumbs />
      <WidgetTimeline items={items} />
      <WidgetOverview item={items[0]} />
      <Button>Archive</Button>
      <Toolbar size="small" />
      <FilterBar title="Filter bar" />
      <span className={'dot dot-' + pickColor('open')} />
    </div>
  );
}
