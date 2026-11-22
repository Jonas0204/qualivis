import { DateLabel } from '../../../shared/components/DateLabel';
import { Checkbox } from '../../../ui/Checkbox/Checkbox';
import type { Shipment } from '../types';
import { ShipmentAmountCell } from './cells/ShipmentAmountCell';

type ShipmentPreviewProps = {
  item: Shipment;
  onSelect?: (id: string) => void;
  compact?: boolean;
};

export function ShipmentPreview({ item, onSelect, compact }: ShipmentPreviewProps) {
  return (
    <article className="shipment-preview">
      <ShipmentAmountCell value={item.id} />
      <Checkbox variant="ghost" />
      <DateLabel title="Date label" />
    </article>
  );
}
