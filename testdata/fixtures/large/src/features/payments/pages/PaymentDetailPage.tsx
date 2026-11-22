import { type ChangeEvent, type FormEvent, useEffect, useState } from 'react';
import { PageContent } from '../../../layout/PageContent';
import { PageHeader } from '../../../layout/PageHeader';
import { Card } from '../../../ui/Card/Card';
import { Stack } from '../../../ui/Stack/Stack';
import { TableRow } from '../../../ui/TableRow/TableRow';
import { PaymentActivityPanel } from '../components/PaymentActivityPanel';
import { PaymentBulkActions } from '../components/PaymentBulkActions';
import { PaymentDetailHeader } from '../components/PaymentDetailHeader';
import { PaymentOverview } from '../components/PaymentOverview';
import { usePayments } from '../hooks/usePayments';

export default function PaymentDetailPage() {
  const { data, isLoading, error } = usePayments();
  const items = data ?? [];
  const [page, setPage] = useState(0);
  const [selected, setSelected] = useState<string | null>(null);
  const [expanded, setExpanded] = useState(false);
  const [draft, setDraft] = useState('');
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [sort, setSort] = useState('name');

  useEffect(() => {
    document.title = 'Payment detail page';
  }, []);

  const handleNextPage = () => {
    setPage(current => current + 1);
  };

  const handleSelect = (id: string) => {
    setSelected(id);
  };

  const handleToggle = () => {
    setExpanded(current => !current);
  };

  const handleDraftChange = (event: ChangeEvent<HTMLInputElement>) => {
    setDraft(event.target.value);
  };

  const summarize = (values: number[]) => {
    if (values.length === 0) {
      return { min: 0, max: 0, mean: 0 };
    }
    const sum = values.reduce((total, value) => total + value, 0);
    return { min: Math.min(...values), max: Math.max(...values), mean: sum / values.length };
  };

  const handleOpen = () => {
    setOpen(true);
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

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    if (draft.trim().length === 0) {
      return;
    }
    setDraft('');
  };

  const exportCsv = (rows: string[][]) => {
    const csv = rows.map(row => row.join(';')).join('\n');
    return new Blob([csv], { type: 'text/csv' });
  };

  const computeTotal = (values: number[]) => {
    let total = 0;
    for (const value of values) {
      total += value;
    }
    return total;
  };

  if (isLoading) {
    return <p className="loading">Loading…</p>;
  }
  if (error) {
    return <p role="alert">{error.message}</p>;
  }

  return (
    <div className="payment-detail-page">
      <PageContent>
        <PageHeader />
        {items.map(item => (
          <PaymentOverview key={item.id} item={item} />
        ))}
        {items.map(item => (
          <PaymentDetailHeader key={item.id} item={item} />
        ))}
        <PaymentActivityPanel items={items} />
        <PaymentBulkActions />
        <Card />
        <TableRow size="small" />
        <Stack size="small" />
        <button type="button" onClick={handleNextPage}>Next</button>
        <button type="button" onClick={() => handleSelect('first')}>Select</button>
        <input value={draft} onChange={handleDraftChange} />
        <button type="button" onClick={handleOpen}>Open</button>
        <button type="submit" onClick={handleSubmit}>Save</button>
        <dl className="details">
          <dt>Delete 1</dt>
          <dd>export</dd>
          <dt>Save 2</dt>
          <dd>save</dd>
          <dt>Duplicate 3</dt>
          <dd>cancel</dd>
          <dt>Details 4</dt>
          <dd>edit</dd>
          <dt>Archive 5</dt>
          <dd>share</dd>
          <dt>Save 6</dt>
          <dd>share</dd>
          <dt>Reject 7</dt>
          <dd>archive</dd>
          <dt>Duplicate 8</dt>
          <dd>share</dd>
          <dt>Send 9</dt>
          <dd>approve</dd>
          <dt>Cancel 10</dt>
          <dd>print</dd>
          <dt>Edit 11</dt>
          <dd>send</dd>
          <dt>Download 12</dt>
          <dd>clear</dd>
          <dt>Import 13</dt>
          <dd>filter</dd>
          <dt>Export 14</dt>
          <dd>import</dd>
          <dt>Details 15</dt>
          <dd>print</dd>
          <dt>Save 16</dt>
          <dd>refresh</dd>
          <dt>Cancel 17</dt>
          <dd>edit</dd>
          <dt>Delete 18</dt>
          <dd>apply</dd>
          <dt>Duplicate 19</dt>
          <dd>download</dd>
          <dt>Refresh 20</dt>
          <dd>send</dd>
          <dt>Print 21</dt>
          <dd>apply</dd>
        </dl>
      </PageContent>
    </div>
  );
}
