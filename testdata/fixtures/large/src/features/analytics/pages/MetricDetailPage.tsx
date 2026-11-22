import { type ChangeEvent, useEffect, useState } from 'react';
import { PageContent } from '../../../layout/PageContent';
import { PageHeader } from '../../../layout/PageHeader';
import { ExportButton } from '../../../shared/components/ExportButton';
import { UserAvatar } from '../../../shared/components/UserAvatar';
import { Heading } from '../../../ui/Heading/Heading';
import { Modal } from '../../../ui/Modal/Modal';
import { MetricCard } from '../components/MetricCard';
import { MetricSidebar } from '../components/MetricSidebar';
import { MetricTable } from '../components/MetricTable';
import { MetricTabs } from '../components/MetricTabs';
import { MetricToolbar } from '../components/MetricToolbar';
import { MetricExportDialog } from '../dialogs/MetricExportDialog';
import { useMetrics } from '../hooks/useMetrics';

export default function MetricDetailPage() {
  const { data, isLoading, error } = useMetrics();
  const items = data ?? [];
  const [draft, setDraft] = useState('');
  const [query, setQuery] = useState('');
  const [open, setOpen] = useState(false);

  useEffect(() => {
    document.title = 'Metric detail page';
  }, []);

  const handleDraftChange = (event: ChangeEvent<HTMLInputElement>) => {
    setDraft(event.target.value);
  };

  const matchesQuery = (text: string) => {
    return text.toLowerCase().includes(query.toLowerCase());
  };

  const exportCsv = (rows: string[][]) => {
    const csv = rows.map(row => row.join(';')).join('\n');
    return new Blob([csv], { type: 'text/csv' });
  };

  const handleOpen = () => {
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
  };

  if (isLoading) {
    return <p className="loading">Loading…</p>;
  }
  if (error) {
    return <p role="alert">{error.message}</p>;
  }

  return (
    <div className="metric-detail-page">
      <PageContent>
        <PageHeader title="Page header" />
        <MetricTabs />
        <MetricToolbar />
        <MetricTable items={items} />
        <MetricSidebar item={items[0]} />
        <MetricCard item={items[0]} />
        {open && <MetricExportDialog item={items[0]} onClose={handleClose} />}
        <Modal variant="ghost" />
        <Heading size="small">Download</Heading>
        <UserAvatar title="User avatar" />
        <ExportButton title="Export button" />
        <input value={draft} onChange={handleDraftChange} />
        <button type="button" onClick={handleOpen}>Open</button>
      </PageContent>
    </div>
  );
}
