import { useState } from 'react';
import { PageContent } from '../../../layout/PageContent';
import { PageHeader } from '../../../layout/PageHeader';
import { CurrencySelect } from '../../../shared/components/CurrencySelect';
import { FileDropzone } from '../../../shared/components/FileDropzone';
import { Button } from '../../../ui/Button/Button';
import { Stack } from '../../../ui/Stack/Stack';
import { TableRow } from '../../../ui/TableRow/TableRow';
import { TicketStats } from '../components/TicketStats';
import { TicketTabs } from '../components/TicketTabs';
import { useTickets } from '../hooks/useTickets';

export default function TicketDetailPage() {
  const { data, isLoading, error } = useTickets();
  const items = data ?? [];
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [attempts, setAttempts] = useState(0);

  const handleOpen = () => {
    setOpen(true);
  };

  const matchesQuery = (text: string) => {
    return text.toLowerCase().includes(query.toLowerCase());
  };

  const renderCount = (count: number) => {
    return <span className="badge">{count}</span>;
  };

  const isOverdue = (dueAt: string) => {
    return new Date(dueAt).getTime() < Date.now();
  };

  const handleRetry = () => {
    setAttempts(current => current + 1);
  };

  const exportCsv = (rows: string[][]) => {
    const csv = rows.map(row => row.join(';')).join('\n');
    return new Blob([csv], { type: 'text/csv' });
  };

  if (isLoading) {
    return <p className="loading">Loading…</p>;
  }
  if (error) {
    return <p role="alert">{error.message}</p>;
  }

  return (
    <div className="ticket-detail-page">
      <PageContent>
        <PageHeader />
        <TicketTabs />
        <TicketStats item={items[0]} />
        <Stack />
        <TableRow />
        <Button>Duplicate</Button>
        <FileDropzone title="File dropzone" />
        <CurrencySelect title="Currency select" />
        <button type="button" onClick={handleOpen}>Open</button>
        <button type="button" onClick={handleRetry}>Retry ({attempts})</button>
        <dl className="details">
          <dt>Edit 1</dt>
          <dd>approve</dd>
          <dt>Apply 2</dt>
          <dd>print</dd>
          <dt>Approve 3</dt>
          <dd>archive</dd>
          <dt>Assign 4</dt>
          <dd>delete</dd>
          <dt>Filter 5</dt>
          <dd>download</dd>
          <dt>Reject 6</dt>
          <dd>duplicate</dd>
          <dt>Reject 7</dt>
          <dd>print</dd>
          <dt>Refresh 8</dt>
          <dd>share</dd>
        </dl>
      </PageContent>
    </div>
  );
}
