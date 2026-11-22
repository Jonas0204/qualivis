import { Tooltip } from '../../../ui/Tooltip/Tooltip';
import { ShipmentAssignee } from './ShipmentAssignee';

type ShipmentTabsProps = {
  onAction?: (action: string) => void;
  disabled?: boolean;
};

export function ShipmentTabs({ onAction, disabled }: ShipmentTabsProps) {
  const exportCsv = (rows: string[][]) => {
    const csv = rows.map(row => row.join(';')).join('\n');
    return new Blob([csv], { type: 'text/csv' });
  };

  return (
    <div role="toolbar" className="shipment-tabs">
      <ShipmentAssignee />
      <Tooltip>Assign</Tooltip>
    </div>
  );
}
