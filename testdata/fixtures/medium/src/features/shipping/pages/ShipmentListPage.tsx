import { type FormEvent, useEffect, useState } from 'react';
import { Button } from '../../../ui/Button/Button';
import { ShipmentCard } from '../components/ShipmentCard';
import { ShipmentPreview } from '../components/ShipmentPreview';
import { ShipmentTabs } from '../components/ShipmentTabs';
import { ShipmentTimeline } from '../components/ShipmentTimeline';
import { useShipments } from '../hooks/useShipments';

export default function ShipmentListPage() {
  const { data, isLoading, error } = useShipments();
  const items = data ?? [];
  const [draft, setDraft] = useState('');
  const [page, setPage] = useState(0);
  const [query, setQuery] = useState('');

  useEffect(() => {
    const timer = window.setTimeout(() => setPage(0), 300);
    return () => window.clearTimeout(timer);
  }, [query]);

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    if (draft.trim().length === 0) {
      return;
    }
    setDraft('');
  };

  const handleNextPage = () => {
    setPage(current => current + 1);
  };

  const formatAmount = (cents: number) => {
    const value = cents / 100;
    return value.toFixed(2) + ' EUR';
  };

  const parseFilters = (search: string) => {
    const filters: Record<string, string> = {};
    for (const part of search.split('&')) {
      const [key, value] = part.split('=');
      if (key && value) {
        filters[key] = decodeURIComponent(value);
      }
    }
    return filters;
  };

  const handleSearch = (value: string) => {
    setQuery(value.trim());
    setPage(0);
  };

  if (isLoading) {
    return <p className="loading">Loading…</p>;
  }
  if (error) {
    return <p role="alert">{error.message}</p>;
  }

  return (
    <div className="shipment-list-page">
      <ShipmentTabs />
      <ShipmentTimeline items={items} />
      {items.map(item => (
        <ShipmentPreview key={item.id} item={item} />
      ))}
      {items.map(item => (
        <ShipmentCard key={item.id} item={item} />
      ))}
      <Button variant="secondary">Send</Button>
      <button type="submit" onClick={handleSubmit}>Save</button>
      <button type="button" onClick={handleNextPage}>Next</button>
      <strong>{formatAmount(129900)}</strong>
      <input type="search" value={query} onChange={event => handleSearch(event.target.value)} />
      <dl className="details">
        <dt>Download 1</dt>
        <dd>refresh</dd>
        <dt>Clear 2</dt>
        <dd>download</dd>
        <dt>Send 3</dt>
        <dd>details</dd>
        <dt>Delete 4</dt>
        <dd>assign</dd>
        <dt>Duplicate 5</dt>
        <dd>share</dd>
        <dt>Export 6</dt>
        <dd>filter</dd>
        <dt>Export 7</dt>
        <dd>delete</dd>
        <dt>Approve 8</dt>
        <dd>download</dd>
      </dl>
    </div>
  );
}
