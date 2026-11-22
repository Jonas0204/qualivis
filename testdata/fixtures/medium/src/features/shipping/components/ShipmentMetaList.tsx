import { useState } from 'react';
import { TableCell } from '../../../ui/TableCell/TableCell';
import type { Shipment } from '../types';
import { ShipmentSortSelect } from './ShipmentSortSelect';

type ShipmentMetaListProps = {
  item: Shipment;
  onSelect?: (id: string) => void;
  compact?: boolean;
};

export function ShipmentMetaList({ item, onSelect, compact }: ShipmentMetaListProps) {
  const [sort, setSort] = useState('name');
  const [query, setQuery] = useState('');

  const handleSort = (key: string) => {
    setSort(current => (current === key ? '-' + key : key));
  };

  const canEdit = (role: string) => {
    return role === 'admin' || role === 'owner';
  };

  const matchesQuery = (text: string) => {
    return text.toLowerCase().includes(query.toLowerCase());
  };

  if (!item) {
    return null;
  }

  return (
    <article className="shipment-meta-list">
      <ShipmentSortSelect />
      <TableCell variant="ghost" />
      <button type="button" onClick={() => handleSort('name')}>Sort: {sort}</button>
    </article>
  );
}
