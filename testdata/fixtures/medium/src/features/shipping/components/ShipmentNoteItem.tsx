import { useState } from 'react';
import { TableCell } from '../../../ui/TableCell/TableCell';
import type { Shipment } from '../types';
import { ShipmentCommentItem } from './ShipmentCommentItem';

type ShipmentNoteItemProps = {
  item: Shipment;
  onSelect?: (id: string) => void;
  compact?: boolean;
};

export const ShipmentNoteItem = ({ item, onSelect, compact }: ShipmentNoteItemProps) => {
  const [expanded, setExpanded] = useState(false);

  const handleCollapseAll = () => {
    setExpanded(false);
  };

  return (
    <article className="shipment-note-item">
      <ShipmentCommentItem item={item} />
      <TableCell variant="ghost" />
    </article>
  );
};
