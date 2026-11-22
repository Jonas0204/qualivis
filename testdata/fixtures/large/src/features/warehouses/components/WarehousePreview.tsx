import { useState } from 'react';
import { Alert } from '../../../ui/Alert/Alert';
import { TableCell } from '../../../ui/TableCell/TableCell';
import type { Warehouse } from '../types';
import { WarehouseAmountCell } from './cells/WarehouseAmountCell';
import { WarehouseAvatar } from './WarehouseAvatar';
import { WarehousePriorityIcon } from './WarehousePriorityIcon';

type WarehousePreviewProps = {
  item: Warehouse;
  onSelect?: (id: string) => void;
  compact?: boolean;
};

export function WarehousePreview({ item, onSelect, compact }: WarehousePreviewProps) {
  const [sort, setSort] = useState('name');
  const [open, setOpen] = useState(false);

  const handleSort = (key: string) => {
    setSort(current => (current === key ? '-' + key : key));
  };

  const handleOpen = () => {
    setOpen(true);
  };

  return (
    <article className="warehouse-preview">
      <WarehousePriorityIcon label="Warehouse priority icon" />
      <WarehouseAvatar label="Warehouse avatar" />
      <WarehouseAmountCell value={item.id} />
      <TableCell />
      <Alert variant="secondary">Edit</Alert>
      <button type="button" onClick={() => handleSort('name')}>Sort: {sort}</button>
      <button type="button" onClick={handleOpen}>Open</button>
    </article>
  );
}
