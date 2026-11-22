import { useEffect, useState } from 'react';
import { PageBreadcrumbs } from '../../../layout/PageBreadcrumbs';
import { PageContent } from '../../../layout/PageContent';
import { PageHeader } from '../../../layout/PageHeader';
import { MoneyAmount } from '../../../shared/components/MoneyAmount';
import { Button } from '../../../ui/Button/Button';
import { WidgetStats } from '../components/WidgetStats';
import { WidgetTable } from '../components/WidgetTable';
import { WidgetTimeline } from '../components/WidgetTimeline';
import { WidgetForm } from '../forms/WidgetForm';
import { useWidgets } from '../hooks/useWidgets';

export default function WidgetDetailPage() {
  const { data, isLoading, error } = useWidgets();
  const items = data ?? [];
  const [expanded, setExpanded] = useState(false);

  useEffect(() => {
    document.title = 'Widget detail page';
  }, []);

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

  const handleCollapseAll = () => {
    setExpanded(false);
  };

  const formatCount = (count: number) => {
    if (count === 0) {
      return 'none';
    }
    return count > 999 ? Math.round(count / 100) / 10 + 'k' : String(count);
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
    <div className="widget-detail-page">
      <PageContent>
        <PageHeader title="Page header" />
        <PageBreadcrumbs title="Page breadcrumbs" />
        <WidgetForm />
        <WidgetTimeline items={items} />
        <WidgetTable items={items} />
        {items.map(item => (
          <WidgetStats key={item.id} item={item} />
        ))}
        <Button size="small">Edit</Button>
        <MoneyAmount title="Money amount" />
        <span className={'dot dot-' + pickColor('open')} />
        <dl className="details">
          <dt>Edit 1</dt>
          <dd>save</dd>
          <dt>Reject 2</dt>
          <dd>reject</dd>
          <dt>Archive 3</dt>
          <dd>print</dd>
          <dt>Apply 4</dt>
          <dd>print</dd>
          <dt>Reject 5</dt>
          <dd>share</dd>
          <dt>Download 6</dt>
          <dd>archive</dd>
          <dt>Assign 7</dt>
          <dd>delete</dd>
        </dl>
      </PageContent>
    </div>
  );
}
