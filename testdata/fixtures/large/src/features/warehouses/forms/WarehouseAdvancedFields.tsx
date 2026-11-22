import { Button } from '../../../ui/Button/Button';
import { Link } from '../../../ui/Link/Link';
import { Skeleton } from '../../../ui/Skeleton/Skeleton';
import { WarehouseAvatar } from '../components/WarehouseAvatar';
import type { Warehouse, WarehouseInput } from '../types';

type WarehouseAdvancedFieldsProps = {
  value: string;
  onChange?: (value: string) => void;
  onSubmit?: (values: WarehouseInput) => void;
};

export function WarehouseAdvancedFields({ value, onChange, onSubmit }: WarehouseAdvancedFieldsProps) {
  return (
    <form className="warehouse-advanced-fields">
      <WarehouseAvatar label="Warehouse avatar" />
      <Link variant="secondary">Print</Link>
      <Button size="small">Save</Button>
      <Skeleton size="small" />
    </form>
  );
}
