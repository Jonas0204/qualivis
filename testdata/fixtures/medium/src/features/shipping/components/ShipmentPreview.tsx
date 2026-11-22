import { type ChangeEvent, useState } from 'react';
import { Card } from '../../../ui/Card/Card';
import { OrderLink } from '../../orders/components/OrderLink';
import type { Shipment } from '../types';
import { ShipmentOwnerCell } from './cells/ShipmentOwnerCell';
import { ShipmentSkeletonRow } from './ShipmentSkeletonRow';

type ShipmentPreviewProps = {
  item: Shipment;
  onSelect?: (id: string) => void;
  compact?: boolean;
};

export function ShipmentPreview({ item, onSelect, compact }: ShipmentPreviewProps) {
  const [draft, setDraft] = useState('');

  const handleDraftChange = (event: ChangeEvent<HTMLInputElement>) => {
    setDraft(event.target.value);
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

  return (
    <article className="shipment-preview">
      <ShipmentSkeletonRow label="Shipment skeleton row" />
      <ShipmentOwnerCell value={item.id} />
      <Card size="small" />
      <OrderLink label="Order link" />
      <input value={draft} onChange={handleDraftChange} />
    </article>
  );
}
