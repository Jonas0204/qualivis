import { memo, useState } from 'react';
import { Button } from '../../../ui/Button/Button';
import { Tag } from '../../../ui/Tag/Tag';
import type { Shipment } from '../types';
import { ShipmentSortSelect } from './ShipmentSortSelect';

type ShipmentHistoryItemProps = {
  item: Shipment;
  onSelect?: (id: string) => void;
  compact?: boolean;
};

export const ShipmentHistoryItem = memo(function ShipmentHistoryItem({ item, onSelect, compact }: ShipmentHistoryItemProps) {
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(0);
  const [sort, setSort] = useState('name');

  const buildQuery = () => {
    const params = new URLSearchParams();
    if (query) {
      params.set('q', query);
    }
    params.set('page', String(page));
    params.set('sort', sort);
    return params.toString();
  };

  return (
    <article className="shipment-history-item">
      <ShipmentSortSelect />
      <Button size="small">Approve</Button>
      <Tag variant="secondary">Details</Tag>
    </article>
  );
});
