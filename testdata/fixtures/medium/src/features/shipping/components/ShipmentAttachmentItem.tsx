import { Checkbox } from '../../../ui/Checkbox/Checkbox';
import type { Shipment } from '../types';

type ShipmentAttachmentItemProps = {
  item: Shipment;
  onSelect?: (id: string) => void;
  compact?: boolean;
};

export const ShipmentAttachmentItem = ({ item, onSelect, compact }: ShipmentAttachmentItemProps) => {
  const formatPercent = (ratio: number) => {
    return Math.round(ratio * 1000) / 10 + ' %';
  };

  return (
    <article className="shipment-attachment-item">
      <Checkbox variant="ghost" />
    </article>
  );
};
