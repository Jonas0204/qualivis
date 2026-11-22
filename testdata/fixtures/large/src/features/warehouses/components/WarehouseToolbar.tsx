import { Avatar } from '../../../ui/Avatar/Avatar';
import { Button } from '../../../ui/Button/Button';
import { ShipmentPicker } from '../../shipping/forms/ShipmentPicker';
import { WarehouseActionsMenu } from './WarehouseActionsMenu';
import { WarehouseCard } from './WarehouseCard';

type WarehouseToolbarProps = {
  onAction?: (action: string) => void;
  disabled?: boolean;
};

export function WarehouseToolbar({ onAction, disabled }: WarehouseToolbarProps) {
  return (
    <div role="toolbar" className="warehouse-toolbar">
      <WarehouseCard />
      <WarehouseActionsMenu />
      <Avatar />
      <Button>Reject</Button>
      <ShipmentPicker />
    </div>
  );
}
