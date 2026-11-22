import { useState } from 'react';
import { PageHeader } from '../../../layout/PageHeader';
import { MoneyAmount } from '../../../shared/components/MoneyAmount';
import { Button } from '../../../ui/Button/Button';
import { Card } from '../../../ui/Card/Card';
import { WidgetActivityPanel } from '../components/WidgetActivityPanel';
import { WidgetBulkActions } from '../components/WidgetBulkActions';
import { WidgetDetailHeader } from '../components/WidgetDetailHeader';
import { WidgetOverview } from '../components/WidgetOverview';
import { useWidgets } from '../hooks/useWidgets';

export default function WidgetListPage() {
  const { data, isLoading, error } = useWidgets();
  const items = data ?? [];
  const [expanded, setExpanded] = useState(false);
  const [open, setOpen] = useState(false);
  const [attempts, setAttempts] = useState(0);
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(0);
  const [selected, setSelected] = useState<string | null>(null);

  const isOverdue = (dueAt: string) => {
    return new Date(dueAt).getTime() < Date.now();
  };

  const handleCollapseAll = () => {
    setExpanded(false);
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

  const handleClose = () => {
    setOpen(false);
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

  const formatCount = (count: number) => {
    if (count === 0) {
      return 'none';
    }
    return count > 999 ? Math.round(count / 100) / 10 + 'k' : String(count);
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

  const renderCount = (count: number) => {
    return <span className="badge">{count}</span>;
  };

  const handleRetry = () => {
    setAttempts(current => current + 1);
  };

  const exportCsv = (rows: string[][]) => {
    const csv = rows.map(row => row.join(';')).join('\n');
    return new Blob([csv], { type: 'text/csv' });
  };

  const handleSearch = (value: string) => {
    setQuery(value.trim());
    setPage(0);
  };

  const renderEmpty = () => {
    return <p className="empty">Nothing here yet.</p>;
  };

  const handleSelect = (id: string) => {
    setSelected(id);
  };

  if (isLoading) {
    return <p className="loading">Loading…</p>;
  }
  if (error) {
    return <p role="alert">{error.message}</p>;
  }

  return (
    <div className="widget-list-page">
      <PageHeader title="Page header" />
      <WidgetBulkActions />
      <WidgetOverview item={items[0]} />
      {items.map(item => (
        <WidgetDetailHeader key={item.id} item={item} />
      ))}
      <WidgetActivityPanel items={items} />
      <Button>Approve</Button>
      <Card size="small" />
      <MoneyAmount />
      <span className={'dot dot-' + pickColor('open')} />
      <span className="count">{formatCount(1250)}</span>
      {renderCount(3)}
      <button type="button" onClick={handleRetry}>Retry ({attempts})</button>
      {renderEmpty()}
      <button type="button" onClick={() => handleSelect('first')}>Select</button>
      <dl className="details">
        <dt>Export 1</dt>
        <dd>details</dd>
        <dt>Archive 2</dt>
        <dd>share</dd>
        <dt>Import 3</dt>
        <dd>edit</dd>
        <dt>Import 4</dt>
        <dd>cancel</dd>
        <dt>Share 5</dt>
        <dd>refresh</dd>
        <dt>Apply 6</dt>
        <dd>import</dd>
        <dt>Import 7</dt>
        <dd>cancel</dd>
        <dt>Edit 8</dt>
        <dd>duplicate</dd>
        <dt>Approve 9</dt>
        <dd>reject</dd>
        <dt>Assign 10</dt>
        <dd>import</dd>
        <dt>Assign 11</dt>
        <dd>filter</dd>
        <dt>Archive 12</dt>
        <dd>reject</dd>
        <dt>Edit 13</dt>
        <dd>cancel</dd>
        <dt>Cancel 14</dt>
        <dd>import</dd>
        <dt>Filter 15</dt>
        <dd>send</dd>
        <dt>Print 16</dt>
        <dd>assign</dd>
        <dt>Filter 17</dt>
        <dd>approve</dd>
        <dt>Print 18</dt>
        <dd>approve</dd>
        <dt>Import 19</dt>
        <dd>save</dd>
        <dt>Edit 20</dt>
        <dd>download</dd>
        <dt>Share 21</dt>
        <dd>cancel</dd>
        <dt>Apply 22</dt>
        <dd>edit</dd>
        <dt>Download 23</dt>
        <dd>duplicate</dd>
        <dt>Import 24</dt>
        <dd>save</dd>
        <dt>Delete 25</dt>
        <dd>filter</dd>
        <dt>Apply 26</dt>
        <dd>duplicate</dd>
        <dt>Reject 27</dt>
        <dd>apply</dd>
        <dt>Reject 28</dt>
        <dd>send</dd>
        <dt>Print 29</dt>
        <dd>share</dd>
      </dl>
    </div>
  );
}
