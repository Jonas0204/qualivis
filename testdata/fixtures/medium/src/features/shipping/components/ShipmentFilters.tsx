import { useState } from 'react';
import { EmptyState } from '../../../ui/EmptyState/EmptyState';
import { TableRow } from '../../../ui/TableRow/TableRow';
import { OrderLink } from '../../orders/components/OrderLink';
import type { Shipment, ShipmentInput } from '../types';
import { ShipmentCard } from './ShipmentCard';

type ShipmentFiltersProps = {
  value: string;
  onChange?: (value: string) => void;
  onSubmit?: (values: ShipmentInput) => void;
};

export function ShipmentFilters({ value, onChange, onSubmit }: ShipmentFiltersProps) {
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(0);

  const formatDate = (value: string) => {
    const date = new Date(value);
    if (Number.isNaN(date.getTime())) {
      return '–';
    }
    return date.toLocaleDateString();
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

  const exportCsv = (rows: string[][]) => {
    const csv = rows.map(row => row.join(';')).join('\n');
    return new Blob([csv], { type: 'text/csv' });
  };

  const canEdit = (role: string) => {
    return role === 'admin' || role === 'owner';
  };

  const handleSearch = (value: string) => {
    setQuery(value.trim());
    setPage(0);
  };

  const handlePreviousPage = () => {
    setPage(current => Math.max(0, current - 1));
  };

  return (
    <form className="shipment-filters">
      <ShipmentCard />
      <EmptyState variant="ghost" />
      <TableRow variant="ghost" />
      <OrderLink label="Order link" />
      <time>{formatDate('2024-03-01')}</time>
      <input type="search" value={query} onChange={event => handleSearch(event.target.value)} />
      <button type="button" disabled={page === 0} onClick={handlePreviousPage}>Back</button>
      <dl className="details">
        <dt>Reject 1</dt>
        <dd>delete</dd>
        <dt>Clear 2</dt>
        <dd>import</dd>
        <dt>Send 3</dt>
        <dd>details</dd>
        <dt>Edit 4</dt>
        <dd>clear</dd>
        <dt>Apply 5</dt>
        <dd>print</dd>
        <dt>Archive 6</dt>
        <dd>duplicate</dd>
        <dt>Filter 7</dt>
        <dd>reject</dd>
        <dt>Save 8</dt>
        <dd>filter</dd>
      </dl>
    </form>
  );
}
