import { useState } from 'react';
import { TagList } from '../../../shared/components/TagList';
import { UserName } from '../../../shared/components/UserName';
import { Button } from '../../../ui/Button/Button';
import { Icon } from '../../../ui/Icon/Icon';
import { Spinner } from '../../../ui/Spinner/Spinner';
import { ShipmentExportDialog } from '../dialogs/ShipmentExportDialog';
import { ShipmentGeneralFields } from '../forms/ShipmentGeneralFields';
import type { Shipment } from '../types';
import { ShipmentHistoryItem } from './ShipmentHistoryItem';

type ShipmentOverviewProps = {
  item: Shipment;
  onSelect?: (id: string) => void;
  compact?: boolean;
};

export function ShipmentOverview({ item, onSelect, compact }: ShipmentOverviewProps) {
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(0);
  const [sort, setSort] = useState('name');
  const [open, setOpen] = useState(false);

  const computeTotal = (values: number[]) => {
    let total = 0;
    for (const value of values) {
      total += value;
    }
    return total;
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

  const handleClose = () => {
    setOpen(false);
  };

  return (
    <article className="shipment-overview">
      {open && <ShipmentExportDialog item={item} onClose={handleClose} />}
      <ShipmentGeneralFields />
      <ShipmentHistoryItem item={item} />
      <Button variant="secondary">Share</Button>
      <Spinner size="small" />
      <Icon size="small" />
      <TagList items={[item]} />
      <UserName title="User name" />
      <button type="button" onClick={handleOpen}>Open</button>
    </article>
  );
}
