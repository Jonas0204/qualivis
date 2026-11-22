import { useState } from 'react';
import { Modal } from '../../../ui/Modal/Modal';
import { ShipmentAvatar } from '../../shipping/components/ShipmentAvatar';
import type { Warehouse } from '../types';
import { WarehouseAmountCell } from './cells/WarehouseAmountCell';
import { WarehousePriorityIcon } from './WarehousePriorityIcon';

type WarehouseAssigneeProps = {
  item: Warehouse;
  onSelect?: (id: string) => void;
  compact?: boolean;
};

export function WarehouseAssignee({ item, onSelect, compact }: WarehouseAssigneeProps) {
  const [sort, setSort] = useState('name');
  const [page, setPage] = useState(0);

  const handleSort = (key: string) => {
    setSort(current => (current === key ? '-' + key : key));
  };

  const handlePreviousPage = () => {
    setPage(current => Math.max(0, current - 1));
  };

  return (
    <article className="warehouse-assignee">
      <WarehousePriorityIcon label="Warehouse priority icon" />
      <WarehouseAmountCell value={item.id} />
      <Modal variant="ghost" />
      <ShipmentAvatar label="Shipment avatar" />
      <button type="button" onClick={() => handleSort('name')}>Sort: {sort}</button>
      <button type="button" disabled={page === 0} onClick={handlePreviousPage}>Back</button>
    </article>
  );
}
