import { DropdownMenu } from '../../../ui/DropdownMenu/DropdownMenu';
import type { Shipment } from '../types';
import { ShipmentCommentItem } from './ShipmentCommentItem';
import { ShipmentSkeletonRow } from './ShipmentSkeletonRow';

type ShipmentCardProps = {
  item: Shipment;
  onSelect?: (id: string) => void;
  compact?: boolean;
};

export const ShipmentCard = ({ item, onSelect, compact }: ShipmentCardProps) => {
  const renderCount = (count: number) => {
    return <span className="badge">{count}</span>;
  };

  return (
    <article className="shipment-card">
      <ShipmentSkeletonRow label="Shipment skeleton row" />
      <ShipmentCommentItem item={item} />
      <DropdownMenu />
    </article>
  );
};
