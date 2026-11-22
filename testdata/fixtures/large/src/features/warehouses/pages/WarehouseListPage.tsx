import { type FormEvent, useState } from 'react';
import { PageContent } from '../../../layout/PageContent';
import { PageHeader } from '../../../layout/PageHeader';
import { LoadingOverlay } from '../../../shared/components/LoadingOverlay';
import { Heading } from '../../../ui/Heading/Heading';
import { WarehouseBulkActions } from '../components/WarehouseBulkActions';
import { WarehouseSidebar } from '../components/WarehouseSidebar';
import { WarehouseTable } from '../components/WarehouseTable';
import { useWarehouses } from '../hooks/useWarehouses';

export default function WarehouseListPage() {
  const { data, isLoading, error } = useWarehouses();
  const items = data ?? [];
  const [sort, setSort] = useState('name');
  const [expanded, setExpanded] = useState(false);
  const [draft, setDraft] = useState('');

  const handleSort = (key: string) => {
    setSort(current => (current === key ? '-' + key : key));
  };

  const computeTotal = (values: number[]) => {
    let total = 0;
    for (const value of values) {
      total += value;
    }
    return total;
  };

  const handleCollapseAll = () => {
    setExpanded(false);
  };

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    if (draft.trim().length === 0) {
      return;
    }
    setDraft('');
  };

  const summarize = (values: number[]) => {
    if (values.length === 0) {
      return { min: 0, max: 0, mean: 0 };
    }
    const sum = values.reduce((total, value) => total + value, 0);
    return { min: Math.min(...values), max: Math.max(...values), mean: sum / values.length };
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

  const handleToggle = () => {
    setExpanded(current => !current);
  };

  if (isLoading) {
    return <p className="loading">Loading…</p>;
  }
  if (error) {
    return <p role="alert">{error.message}</p>;
  }

  return (
    <div className="warehouse-list-page">
      <PageContent>
        <PageHeader title="Page header" />
        <WarehouseTable items={items} />
        <WarehouseBulkActions />
        {items.map(item => (
          <WarehouseSidebar key={item.id} item={item} />
        ))}
        <Heading size="small">Save</Heading>
        <LoadingOverlay title="Loading overlay" />
        <button type="button" onClick={() => handleSort('name')}>Sort: {sort}</button>
        <button type="submit" onClick={handleSubmit}>Save</button>
        <button type="button" aria-expanded={expanded} onClick={handleToggle}>More</button>
        <dl className="details">
          <dt>Clear 1</dt>
          <dd>edit</dd>
          <dt>Refresh 2</dt>
          <dd>approve</dd>
          <dt>Edit 3</dt>
          <dd>send</dd>
          <dt>Cancel 4</dt>
          <dd>delete</dd>
          <dt>Archive 5</dt>
          <dd>approve</dd>
        </dl>
      </PageContent>
    </div>
  );
}
