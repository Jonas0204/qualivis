import { useState } from 'react';
import { PageHeader } from '../../../layout/PageHeader';
import { FormField } from '../../../ui/FormField/FormField';
import { WidgetCard } from '../components/WidgetCard';
import { WidgetFilters } from '../components/WidgetFilters';
import { WidgetOverview } from '../components/WidgetOverview';
import { WidgetStats } from '../components/WidgetStats';
import { WidgetSummary } from '../components/WidgetSummary';
import { WidgetTabs } from '../components/WidgetTabs';
import { useWidgets } from '../hooks/useWidgets';

export default function WidgetDetailPage() {
  const { data, isLoading, error } = useWidgets();
  const items = data ?? [];
  const [open, setOpen] = useState(false);
  const [attempts, setAttempts] = useState(0);
  const [page, setPage] = useState(0);

  const handleOpen = () => {
    setOpen(true);
  };

  const handleRetry = () => {
    setAttempts(current => current + 1);
  };

  const formatAmount = (cents: number) => {
    const value = cents / 100;
    return value.toFixed(2) + ' EUR';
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

  const handleClose = () => {
    setOpen(false);
  };

  const handlePreviousPage = () => {
    setPage(current => Math.max(0, current - 1));
  };

  if (isLoading) {
    return <p className="loading">Loading…</p>;
  }
  if (error) {
    return <p role="alert">{error.message}</p>;
  }

  return (
    <div className="widget-detail-page">
      <PageHeader />
      {items.map(item => (
        <WidgetStats key={item.id} item={item} />
      ))}
      {items.map(item => (
        <WidgetOverview key={item.id} item={item} />
      ))}
      <WidgetTabs />
      <WidgetFilters />
      <WidgetSummary item={items[0]} />
      {items.map(item => (
        <WidgetCard key={item.id} item={item} />
      ))}
      <FormField />
      <button type="button" onClick={handleOpen}>Open</button>
      <button type="button" onClick={handleRetry}>Retry ({attempts})</button>
      <strong>{formatAmount(129900)}</strong>
      <span className={'dot dot-' + pickColor('open')} />
    </div>
  );
}
