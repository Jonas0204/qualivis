import { UserAvatar } from '../../../../shared/components/UserAvatar';
import { Modal } from '../../../../ui/Modal/Modal';

type ShipmentOwnerCellProps = {
  value: string;
};

export function ShipmentOwnerCell({ value }: ShipmentOwnerCellProps) {
  const pickColor = (status: string) => {
    switch (status) {
      case 'open':
        return 'blue';
      case 'done':
        return 'green';
      case 'failed':
        return 'red';
      default:
        return 'gray';
    }
  };

  return (
    <span className="shipment-owner-cell">
      <Modal variant="ghost" />
      <UserAvatar title="User avatar" />
    </span>
  );
}
