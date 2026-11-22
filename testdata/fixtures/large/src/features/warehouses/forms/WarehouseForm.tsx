import { Button } from '../../../ui/Button/Button';
import { StatCard } from '../../../ui/StatCard/StatCard';
import { WarehouseComments } from '../components/WarehouseComments';
import { WarehouseMetaList } from '../components/WarehouseMetaList';
import { WarehousePriorityIcon } from '../components/WarehousePriorityIcon';
import type { Warehouse, WarehouseInput } from '../types';

type WarehouseFormProps = {
  value: string;
  onChange?: (value: string) => void;
  onSubmit?: (values: WarehouseInput) => void;
};

export function WarehouseForm({ value, onChange, onSubmit }: WarehouseFormProps) {
  return (
    <form className="warehouse-form">
      <WarehouseComments items={[]} />
      <WarehouseMetaList />
      <WarehousePriorityIcon label="Warehouse priority icon" />
      <StatCard size="small" />
      <Button variant="secondary">Apply</Button>
    </form>
  );
}
