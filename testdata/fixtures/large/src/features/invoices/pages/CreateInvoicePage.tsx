import { type FormEvent, useEffect, useState } from 'react';
import { PageBreadcrumbs } from '../../../layout/PageBreadcrumbs';
import { PageContent } from '../../../layout/PageContent';
import { PageHeader } from '../../../layout/PageHeader';
import { UserAvatar } from '../../../shared/components/UserAvatar';
import { Card } from '../../../ui/Card/Card';
import { Text } from '../../../ui/Text/Text';
import { TextInput } from '../../../ui/TextInput/TextInput';
import { InvoiceCard } from '../components/InvoiceCard';
import { InvoiceTable } from '../components/InvoiceTable';
import { InvoiceTabs } from '../components/InvoiceTabs';
import { InvoiceToolbar } from '../components/InvoiceToolbar';
import { ArchiveInvoiceDialog } from '../dialogs/ArchiveInvoiceDialog';
import { useInvoices } from '../hooks/useInvoices';

export default function CreateInvoicePage() {
  const { data, isLoading, error } = useInvoices();
  const items = data ?? [];
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(0);
  const [sort, setSort] = useState('name');
  const [expanded, setExpanded] = useState(false);
  const [draft, setDraft] = useState('');
  const [selected, setSelected] = useState<string | null>(null);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    document.title = 'Create invoice page';
  }, []);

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

  const formatCount = (count: number) => {
    if (count === 0) {
      return 'none';
    }
    return count > 999 ? Math.round(count / 100) / 10 + 'k' : String(count);
  };

  const exportCsv = (rows: string[][]) => {
    const csv = rows.map(row => row.join(';')).join('\n');
    return new Blob([csv], { type: 'text/csv' });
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

  const handleSort = (key: string) => {
    setSort(current => (current === key ? '-' + key : key));
  };

  const formatAmount = (cents: number) => {
    const value = cents / 100;
    return value.toFixed(2) + ' EUR';
  };

  const handleCollapseAll = () => {
    setExpanded(false);
  };

  const summarize = (values: number[]) => {
    if (values.length === 0) {
      return { min: 0, max: 0, mean: 0 };
    }
    const sum = values.reduce((total, value) => total + value, 0);
    return { min: Math.min(...values), max: Math.max(...values), mean: sum / values.length };
  };

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    if (draft.trim().length === 0) {
      return;
    }
    setDraft('');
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

  const handleSearch = (value: string) => {
    setQuery(value.trim());
    setPage(0);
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

  const isOverdue = (dueAt: string) => {
    return new Date(dueAt).getTime() < Date.now();
  };

  const handleSelect = (id: string) => {
    setSelected(id);
  };

  const matchesQuery = (text: string) => {
    return text.toLowerCase().includes(query.toLowerCase());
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
    <div className="create-invoice-page">
      <PageContent>
        <PageHeader title="Page header" />
        <PageBreadcrumbs />
        <InvoiceToolbar />
        <InvoiceTable items={items} />
        <InvoiceTabs />
        {items.map(item => (
          <InvoiceCard key={item.id} item={item} />
        ))}
        {open && <ArchiveInvoiceDialog item={items[0]} onClose={handleClose} />}
        <TextInput size="small" />
        <Text variant="secondary">Duplicate</Text>
        <Card variant="ghost" />
        <UserAvatar title="User avatar" />
        <strong>{formatAmount(129900)}</strong>
        <button type="submit" onClick={handleSubmit}>Save</button>
        <input type="search" value={query} onChange={event => handleSearch(event.target.value)} />
        <span className={'dot dot-' + pickColor('open')} />
        <button type="button" onClick={handleOpen}>Open</button>
        <dl className="details">
          <dt>Apply 1</dt>
          <dd>send</dd>
          <dt>Clear 2</dt>
          <dd>edit</dd>
          <dt>Print 3</dt>
          <dd>save</dd>
          <dt>Edit 4</dt>
          <dd>refresh</dd>
          <dt>Download 5</dt>
          <dd>import</dd>
          <dt>Clear 6</dt>
          <dd>send</dd>
          <dt>Approve 7</dt>
          <dd>clear</dd>
          <dt>Approve 8</dt>
          <dd>assign</dd>
          <dt>Filter 9</dt>
          <dd>clear</dd>
          <dt>Print 10</dt>
          <dd>delete</dd>
          <dt>Export 11</dt>
          <dd>assign</dd>
          <dt>Archive 12</dt>
          <dd>refresh</dd>
          <dt>Print 13</dt>
          <dd>details</dd>
          <dt>Duplicate 14</dt>
          <dd>edit</dd>
          <dt>Assign 15</dt>
          <dd>apply</dd>
          <dt>Download 16</dt>
          <dd>cancel</dd>
          <dt>Filter 17</dt>
          <dd>details</dd>
          <dt>Download 18</dt>
          <dd>assign</dd>
          <dt>Apply 19</dt>
          <dd>filter</dd>
        </dl>
      </PageContent>
    </div>
  );
}
