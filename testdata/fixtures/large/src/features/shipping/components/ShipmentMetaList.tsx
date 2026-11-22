import { useState } from 'react';
import { EmptySearch } from '../../../shared/components/EmptySearch';
import { MoneyAmount } from '../../../shared/components/MoneyAmount';
import { Button } from '../../../ui/Button/Button';
import type { Shipment } from '../types';
import { ShipmentAttachmentItem } from './ShipmentAttachmentItem';
import { ShipmentSkeletonRow } from './ShipmentSkeletonRow';

type ShipmentMetaListProps = {
  item: Shipment;
  onSelect?: (id: string) => void;
  compact?: boolean;
};

export const ShipmentMetaList = ({ item, onSelect, compact }: ShipmentMetaListProps) => {
  const [expanded, setExpanded] = useState(false);

  const handleToggle = () => {
    setExpanded(current => !current);
  };

  const canEdit = (role: string) => {
    return role === 'admin' || role === 'owner';
  };

  if (!item) {
    return null;
  }

  return (
    <article className="shipment-meta-list">
      <ShipmentSkeletonRow label="Shipment skeleton row" />
      <ShipmentAttachmentItem item={item} />
      <Button>Details</Button>
      <MoneyAmount />
      <EmptySearch title="Empty search" />
      <button type="button" aria-expanded={expanded} onClick={handleToggle}>More</button>
    </article>
  );
};
