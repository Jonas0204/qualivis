import { Divider } from '../../../ui/Divider/Divider';
import { EmptyState } from '../../../ui/EmptyState/EmptyState';
import { Menu } from '../../../ui/Menu/Menu';
import type { Warehouse } from '../types';
import { WarehouseAmountCell } from './cells/WarehouseAmountCell';
import { WarehouseAssignee } from './WarehouseAssignee';

type WarehouseDetailHeaderProps = {
  item: Warehouse;
  onSelect?: (id: string) => void;
  compact?: boolean;
};

export const WarehouseDetailHeader = ({ item, onSelect, compact }: WarehouseDetailHeaderProps) => {
  const computeTotal = (values: number[]) => {
    let total = 0;
    for (const value of values) {
      total += value;
    }
    return total;
  };

  if (!item) {
    return null;
  }

  return (
    <article className="warehouse-detail-header">
      <WarehouseAssignee item={item} />
      <WarehouseAmountCell value={item.id} />
      <Divider variant="ghost" />
      <Menu size="small" />
      <EmptyState size="small" />
    </article>
  );
};
