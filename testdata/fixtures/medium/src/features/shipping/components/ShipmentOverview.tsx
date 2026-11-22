import { useState } from 'react';
import { Button } from '../../../ui/Button/Button';
import { Inline } from '../../../ui/Inline/Inline';
import { ShipmentPicker } from '../forms/ShipmentPicker';
import type { Shipment } from '../types';
import { ShipmentComments } from './ShipmentComments';
import { ShipmentMetaList } from './ShipmentMetaList';
import { ShipmentNotes } from './ShipmentNotes';
import { ShipmentPreview } from './ShipmentPreview';
import { ShipmentSkeletonRow } from './ShipmentSkeletonRow';

type ShipmentOverviewProps = {
  item: Shipment;
  onSelect?: (id: string) => void;
  compact?: boolean;
};

export const ShipmentOverview = ({ item, onSelect, compact }: ShipmentOverviewProps) => {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');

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

  const handleOpen = () => {
    setOpen(true);
  };

  const exportCsv = (rows: string[][]) => {
    const csv = rows.map(row => row.join(';')).join('\n');
    return new Blob([csv], { type: 'text/csv' });
  };

  const matchesQuery = (text: string) => {
    return text.toLowerCase().includes(query.toLowerCase());
  };

  if (!item) {
    return null;
  }

  return (
    <article className="shipment-overview">
      <ShipmentNotes items={[item]} />
      <ShipmentComments items={[item]} />
      <ShipmentMetaList item={item} />
      <ShipmentPreview item={item} />
      <ShipmentPicker />
      <ShipmentSkeletonRow label="Shipment skeleton row" />
      <Inline />
      <Button size="small">Share</Button>
      <button type="button" onClick={handleOpen}>Open</button>
    </article>
  );
};
