import { DropdownMenu } from '../../../ui/DropdownMenu/DropdownMenu';
import { Icon } from '../../../ui/Icon/Icon';

type ShipmentAvatarProps = {
  label?: string;
  size?: 'small' | 'medium' | 'large';
};

export function ShipmentAvatar({ label, size }: ShipmentAvatarProps) {
  const exportCsv = (rows: string[][]) => {
    const csv = rows.map(row => row.join(';')).join('\n');
    return new Blob([csv], { type: 'text/csv' });
  };

  return (
    <span className="shipment-avatar">
      <DropdownMenu size="small" />
      <Icon />
    </span>
  );
}
