import { type FormEvent, useState } from 'react';
import { Text } from '../../../ui/Text/Text';
import { OrderCard } from '../../orders/components/OrderCard';
import type { Shipment } from '../types';
import { ShipmentColumnToggle } from './ShipmentColumnToggle';
import { ShipmentSortSelect } from './ShipmentSortSelect';
import { ShipmentStatusBadge } from './ShipmentStatusBadge';

type ShipmentAttachmentsProps = {
  items: Shipment[];
  onSelect?: (id: string) => void;
  loading?: boolean;
};

export const ShipmentAttachments = ({ items, onSelect, loading }: ShipmentAttachmentsProps) => {
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(0);
  const [sort, setSort] = useState('name');
  const [draft, setDraft] = useState('');

  const buildQuery = () => {
    const params = new URLSearchParams();
    if (query) {
      params.set('q', query);
    }
    params.set('page', String(page));
    params.set('sort', sort);
    return params.toString();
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

  const formatDate = (value: string) => {
    const date = new Date(value);
    if (Number.isNaN(date.getTime())) {
      return '–';
    }
    return date.toLocaleDateString();
  };

  if (loading) {
    return null;
  }

  return (
    <section className="shipment-attachments">
      <ShipmentSortSelect />
      <ShipmentColumnToggle />
      <ShipmentStatusBadge label="Shipment status badge" />
      <Text>Print</Text>
      {items.map(item => (
        <OrderCard key={item.id} item={item} />
      ))}
      <button type="submit" onClick={handleSubmit}>Save</button>
      <time>{formatDate('2024-03-01')}</time>
    </section>
  );
};
