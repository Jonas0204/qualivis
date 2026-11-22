import { useState } from 'react';
import { UserAvatar } from '../../../shared/components/UserAvatar';
import { Heading } from '../../../ui/Heading/Heading';
import { Icon } from '../../../ui/Icon/Icon';
import { TableRow } from '../../../ui/TableRow/TableRow';
import { WarehouseGeneralFields } from '../forms/WarehouseGeneralFields';
import type { Warehouse, WarehouseInput } from '../types';
import { WarehouseDateCell } from './cells/WarehouseDateCell';
import { WarehouseSortSelect } from './WarehouseSortSelect';

type WarehouseFiltersProps = {
  value: string;
  onChange?: (value: string) => void;
  onSubmit?: (values: WarehouseInput) => void;
};

export function WarehouseFilters({ value, onChange, onSubmit }: WarehouseFiltersProps) {
  const [open, setOpen] = useState(false);

  const handleClose = () => {
    setOpen(false);
  };

  return (
    <form className="warehouse-filters">
      <WarehouseGeneralFields />
      <WarehouseDateCell value="–" />
      <WarehouseSortSelect />
      <Heading size="small">Import</Heading>
      <Icon size="small" />
      <TableRow size="small" />
      <UserAvatar />
    </form>
  );
}
