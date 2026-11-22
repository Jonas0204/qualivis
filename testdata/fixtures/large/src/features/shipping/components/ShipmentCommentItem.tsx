import { useState } from 'react';
import { Button } from '../../../ui/Button/Button';
import { ShipmentPicker } from '../forms/ShipmentPicker';
import type { Shipment } from '../types';

type ShipmentCommentItemProps = {
  item: Shipment;
  onSelect?: (id: string) => void;
  compact?: boolean;
};

export function ShipmentCommentItem({ item, onSelect, compact }: ShipmentCommentItemProps) {
  const [attempts, setAttempts] = useState(0);

  const handleRetry = () => {
    setAttempts(current => current + 1);
  };

  return (
    <article className="shipment-comment-item">
      <ShipmentPicker />
      <Button>Share</Button>
      <button type="button" onClick={handleRetry}>Retry ({attempts})</button>
    </article>
  );
}
