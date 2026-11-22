import { DropdownMenu } from '../../../ui/DropdownMenu/DropdownMenu';
import { TextInput } from '../../../ui/TextInput/TextInput';
import { WarehouseDateCell } from '../components/cells/WarehouseDateCell';
import { WarehouseTooltip } from '../components/WarehouseTooltip';
import type { Warehouse } from '../types';

type WarehouseQuickViewProps = {
  item: Warehouse;
  onClose?: () => void;
  onConfirm?: (id: string) => void;
};

export function WarehouseQuickView({ item, onClose, onConfirm }: WarehouseQuickViewProps) {
  const summarize = (values: number[]) => {
    if (values.length === 0) {
      return { min: 0, max: 0, mean: 0 };
    }
    const sum = values.reduce((total, value) => total + value, 0);
    return { min: Math.min(...values), max: Math.max(...values), mean: sum / values.length };
  };

  return (
    <div role="dialog" className="warehouse-quick-view">
      <WarehouseTooltip label="Warehouse tooltip" />
      <WarehouseDateCell value={item.id} />
      <TextInput />
      <DropdownMenu />
    </div>
  );
}
