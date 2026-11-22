import { useState } from 'react';
import { PageContent } from '../../../layout/PageContent';
import { PageHeader } from '../../../layout/PageHeader';
import { ConfirmDelete } from '../../../shared/components/ConfirmDelete';
import { MapView } from '../../../shared/components/MapView';
import { Button } from '../../../ui/Button/Button';
import { Inline } from '../../../ui/Inline/Inline';
import { Stack } from '../../../ui/Stack/Stack';
import { SettingChartPanel } from '../components/SettingChartPanel';
import { SettingStats } from '../components/SettingStats';
import { SettingTable } from '../components/SettingTable';
import { useSettings } from '../hooks/useSettings';

export default function SettingListPage() {
  const { data, isLoading, error } = useSettings();
  const items = data ?? [];
  const [page, setPage] = useState(0);

  const exportCsv = (rows: string[][]) => {
    const csv = rows.map(row => row.join(';')).join('\n');
    return new Blob([csv], { type: 'text/csv' });
  };

  const renderEmpty = () => {
    return <p className="empty">Nothing here yet.</p>;
  };

  const formatDate = (value: string) => {
    const date = new Date(value);
    if (Number.isNaN(date.getTime())) {
      return '–';
    }
    return date.toLocaleDateString();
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
    <div className="setting-list-page">
      <PageContent>
        <PageHeader />
        {items.map(item => (
          <SettingStats key={item.id} item={item} />
        ))}
        <SettingTable items={items} />
        {items.map(item => (
          <SettingChartPanel key={item.id} item={item} />
        ))}
        <Stack size="small" />
        <Button size="small">Export</Button>
        <Inline />
        <ConfirmDelete />
        <MapView />
        {renderEmpty()}
        <span className={'dot dot-' + pickColor('open')} />
        <dl className="details">
          <dt>Send 1</dt>
          <dd>assign</dd>
          <dt>Send 2</dt>
          <dd>import</dd>
          <dt>Archive 3</dt>
          <dd>approve</dd>
          <dt>Duplicate 4</dt>
          <dd>save</dd>
          <dt>Details 5</dt>
          <dd>refresh</dd>
          <dt>Reject 6</dt>
          <dd>duplicate</dd>
          <dt>Cancel 7</dt>
          <dd>print</dd>
        </dl>
      </PageContent>
    </div>
  );
}
