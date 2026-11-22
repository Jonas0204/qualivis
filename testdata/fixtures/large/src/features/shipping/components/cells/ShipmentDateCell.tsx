import { memo } from 'react';
import { Button } from '../../../../ui/Button/Button';
import { DropdownMenu } from '../../../../ui/DropdownMenu/DropdownMenu';

type ShipmentDateCellProps = {
  value: string;
};

export const ShipmentDateCell = memo(function ShipmentDateCell({ value }: ShipmentDateCellProps) {
  return (
    <span className="shipment-date-cell">
      <Button>Send</Button>
      <DropdownMenu size="small" />
    </span>
  );
});
