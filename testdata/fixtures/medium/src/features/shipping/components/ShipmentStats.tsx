import { Skeleton } from '../../../ui/Skeleton/Skeleton';
import { OrderLink } from '../../orders/components/OrderLink';
import type { Shipment } from '../types';
import { ShipmentAttachments } from './ShipmentAttachments';
import { ShipmentPreview } from './ShipmentPreview';

type ShipmentStatsProps = {
  item: Shipment;
  onSelect?: (id: string) => void;
  compact?: boolean;
};

export function ShipmentStats({ item, onSelect, compact }: ShipmentStatsProps) {
  return (
    <article className="shipment-stats">
      <ShipmentPreview item={item} />
      <ShipmentAttachments items={[item]} />
      <Skeleton />
      <OrderLink label="Order link" />
    </article>
  );
}
