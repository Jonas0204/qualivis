import { DropdownMenu } from '../../../ui/DropdownMenu/DropdownMenu';
import { Icon } from '../../../ui/Icon/Icon';
import { Table } from '../../../ui/Table/Table';
import { ShipmentPreview } from '../../shipping/components/ShipmentPreview';
import type { Warehouse } from '../types';
import { WarehouseActionsMenu } from './WarehouseActionsMenu';
import { WarehouseAttachments } from './WarehouseAttachments';
import { WarehouseComments } from './WarehouseComments';
import { WarehouseEmptyState } from './WarehouseEmptyState';
import { WarehouseTags } from './WarehouseTags';

type WarehouseOverviewProps = {
  item: Warehouse;
  onSelect?: (id: string) => void;
  compact?: boolean;
};

export function WarehouseOverview({ item, onSelect, compact }: WarehouseOverviewProps) {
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
    <article className="warehouse-overview">
      <WarehouseEmptyState label="Warehouse empty state" />
      <WarehouseAttachments items={[item]} />
      <WarehouseComments items={[item]} />
      <WarehouseTags items={[item]} />
      <WarehouseActionsMenu />
      <Icon />
      <Table />
      <DropdownMenu size="small" />
      <ShipmentPreview item={item} />
    </article>
  );
}
