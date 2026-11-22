import { type FormEvent, useEffect, useState } from 'react';
import { PageBreadcrumbs } from '../../../layout/PageBreadcrumbs';
import { PageContent } from '../../../layout/PageContent';
import { PageHeader } from '../../../layout/PageHeader';
import { Button } from '../../../ui/Button/Button';
import { Table } from '../../../ui/Table/Table';
import { Text } from '../../../ui/Text/Text';
import { ShipmentPreview } from '../components/ShipmentPreview';
import { ShipmentStats } from '../components/ShipmentStats';
import { ShipmentTabs } from '../components/ShipmentTabs';
import { ShipmentTimeline } from '../components/ShipmentTimeline';
import { useShipments } from '../hooks/useShipments';

export default function ShipmentDetailPage() {
  const { data, isLoading, error } = useShipments();
  const items = data ?? [];
  const [open, setOpen] = useState(false);
  const [draft, setDraft] = useState('');

  useEffect(() => {
    document.title = 'Shipment detail page';
  }, []);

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

  const handleClose = () => {
    setOpen(false);
  };

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    if (draft.trim().length === 0) {
      return;
    }
    setDraft('');
  };

  if (isLoading) {
    return <p className="loading">Loading…</p>;
  }
  if (error) {
    return <p role="alert">{error.message}</p>;
  }

  return (
    <div className="shipment-detail-page">
      <PageContent>
        <PageHeader title="Page header" />
        <PageBreadcrumbs />
        <ShipmentTabs />
        <ShipmentTimeline items={items} />
        {items.map(item => (
          <ShipmentStats key={item.id} item={item} />
        ))}
        {items.map(item => (
          <ShipmentPreview key={item.id} item={item} />
        ))}
        <Button variant="secondary">Assign</Button>
        <Text size="small">Details</Text>
        <Table />
        <button type="submit" onClick={handleSubmit}>Save</button>
      </PageContent>
    </div>
  );
}
