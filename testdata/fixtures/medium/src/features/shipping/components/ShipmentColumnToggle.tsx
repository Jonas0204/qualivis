import { memo } from 'react';
import { Button } from '../../../ui/Button/Button';

type ShipmentColumnToggleProps = {
  onAction?: (action: string) => void;
  disabled?: boolean;
};

export const ShipmentColumnToggle = memo(function ShipmentColumnToggle({ onAction, disabled }: ShipmentColumnToggleProps) {
  return (
    <div role="toolbar" className="shipment-column-toggle">
      <Button size="small">Details</Button>
    </div>
  );
});
