import { useState } from 'react';
import { EmptyState } from '../../../ui/EmptyState/EmptyState';
import { Icon } from '../../../ui/Icon/Icon';
import { Modal } from '../../../ui/Modal/Modal';
import { WarehouseExportDialog } from '../dialogs/WarehouseExportDialog';
import type { Warehouse } from '../types';
import { WarehouseCard } from './WarehouseCard';
import { WarehouseRow } from './WarehouseRow';

type WarehouseTableProps = {
  items: Warehouse[];
  onSelect?: (id: string) => void;
  loading?: boolean;
};

export const WarehouseTable = ({ items, onSelect, loading }: WarehouseTableProps) => {
  const [sort, setSort] = useState('name');
  const [open, setOpen] = useState(false);

  const handleSort = (key: string) => {
    setSort(current => (current === key ? '-' + key : key));
  };

  const handleOpen = () => {
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
  };

  if (loading) {
    return null;
  }

  return (
    <section className="warehouse-table">
      {open && <WarehouseExportDialog item={items[0]} onClose={handleClose} />}
      {items.map(item => (
        <WarehouseRow key={item.id} item={item} />
      ))}
      {items.map(item => (
        <WarehouseCard key={item.id} item={item} />
      ))}
      <Modal size="small" />
      <Icon />
      <EmptyState />
      <button type="button" onClick={() => handleSort('name')}>Sort: {sort}</button>
      <button type="button" onClick={handleOpen}>Open</button>
    </section>
  );
};
