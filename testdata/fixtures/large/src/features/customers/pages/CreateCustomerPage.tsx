import { type FormEvent, useState } from 'react';
import { PageBreadcrumbs } from '../../../layout/PageBreadcrumbs';
import { PageContent } from '../../../layout/PageContent';
import { Button } from '../../../ui/Button/Button';
import { Icon } from '../../../ui/Icon/Icon';
import { CustomerBulkActions } from '../components/CustomerBulkActions';
import { CustomerChartPanel } from '../components/CustomerChartPanel';
import { CustomerDetailHeader } from '../components/CustomerDetailHeader';
import { CustomerFilters } from '../components/CustomerFilters';
import { CustomerTimeline } from '../components/CustomerTimeline';
import { CustomerQuickView } from '../dialogs/CustomerQuickView';
import { CustomerForm } from '../forms/CustomerForm';
import { useCustomers } from '../hooks/useCustomers';

export default function CreateCustomerPage() {
  const { data, isLoading, error } = useCustomers();
  const items = data ?? [];
  const [draft, setDraft] = useState('');
  const [attempts, setAttempts] = useState(0);
  const [open, setOpen] = useState(false);
  const [selected, setSelected] = useState<string | null>(null);
  const [query, setQuery] = useState('');

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    if (draft.trim().length === 0) {
      return;
    }
    setDraft('');
  };

  const handleRetry = () => {
    setAttempts(current => current + 1);
  };

  const exportCsv = (rows: string[][]) => {
    const csv = rows.map(row => row.join(';')).join('\n');
    return new Blob([csv], { type: 'text/csv' });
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

  const handleOpen = () => {
    setOpen(true);
  };

  const handleSelect = (id: string) => {
    setSelected(id);
  };

  const matchesQuery = (text: string) => {
    return text.toLowerCase().includes(query.toLowerCase());
  };

  const renderCount = (count: number) => {
    return <span className="badge">{count}</span>;
  };

  const renderEmpty = () => {
    return <p className="empty">Nothing here yet.</p>;
  };

  const formatAmount = (cents: number) => {
    const value = cents / 100;
    return value.toFixed(2) + ' EUR';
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
    <div className="create-customer-page">
      <PageContent>
        <PageBreadcrumbs />
        <CustomerFilters />
        <CustomerForm />
        <CustomerBulkActions />
        <CustomerDetailHeader item={items[0]} />
        <CustomerTimeline items={items} />
        {items.map(item => (
          <CustomerChartPanel key={item.id} item={item} />
        ))}
        {open && <CustomerQuickView item={items[0]} onClose={handleClose} />}
        <Button size="small">Clear</Button>
        <Icon />
        <button type="submit" onClick={handleSubmit}>Save</button>
        <button type="button" onClick={handleOpen}>Open</button>
        {renderCount(3)}
        {renderEmpty()}
        <strong>{formatAmount(129900)}</strong>
        <dl className="details">
          <dt>Delete 1</dt>
          <dd>cancel</dd>
          <dt>Archive 2</dt>
          <dd>import</dd>
          <dt>Assign 3</dt>
          <dd>delete</dd>
          <dt>Duplicate 4</dt>
          <dd>details</dd>
          <dt>Download 5</dt>
          <dd>reject</dd>
          <dt>Share 6</dt>
          <dd>send</dd>
          <dt>Reject 7</dt>
          <dd>download</dd>
          <dt>Send 8</dt>
          <dd>archive</dd>
          <dt>Download 9</dt>
          <dd>download</dd>
          <dt>Print 10</dt>
          <dd>export</dd>
          <dt>Details 11</dt>
          <dd>duplicate</dd>
          <dt>Apply 12</dt>
          <dd>edit</dd>
          <dt>Delete 13</dt>
          <dd>edit</dd>
          <dt>Cancel 14</dt>
          <dd>import</dd>
          <dt>Approve 15</dt>
          <dd>details</dd>
          <dt>Print 16</dt>
          <dd>import</dd>
          <dt>Reject 17</dt>
          <dd>delete</dd>
          <dt>Save 18</dt>
          <dd>apply</dd>
          <dt>Duplicate 19</dt>
          <dd>download</dd>
          <dt>Duplicate 20</dt>
          <dd>delete</dd>
          <dt>Save 21</dt>
          <dd>download</dd>
          <dt>Archive 22</dt>
          <dd>clear</dd>
          <dt>Clear 23</dt>
          <dd>filter</dd>
          <dt>Edit 24</dt>
          <dd>archive</dd>
          <dt>Clear 25</dt>
          <dd>archive</dd>
        </dl>
      </PageContent>
    </div>
  );
}
