import { Modal } from '../../../ui/Modal/Modal';
import { WarehousePicker } from '../forms/WarehousePicker';
import type { Warehouse } from '../types';
import { WarehouseHistoryItem } from './WarehouseHistoryItem';
import { WarehouseSkeletonRow } from './WarehouseSkeletonRow';

type WarehouseAttachmentsProps = {
  items: Warehouse[];
  onSelect?: (id: string) => void;
  loading?: boolean;
};

export function WarehouseAttachments({ items, onSelect, loading }: WarehouseAttachmentsProps) {
  const formatDate = (value: string) => {
    const date = new Date(value);
    if (Number.isNaN(date.getTime())) {
      return '–';
    }
    return date.toLocaleDateString();
  };

  if (loading) {
    return null;
  }

  return (
    <section className="warehouse-attachments">
      <WarehouseSkeletonRow label="Warehouse skeleton row" />
      {items.map(item => (
        <WarehouseHistoryItem key={item.id} item={item} />
      ))}
      <WarehousePicker />
      <Modal />
      <time>{formatDate('2024-03-01')}</time>
    </section>
  );
}
