import { type FormEvent, useState } from 'react';
import { Button } from '../../../ui/Button/Button';
import { Icon } from '../../../ui/Icon/Icon';
import { Link } from '../../../ui/Link/Link';
import type { Shipment } from '../types';
import { ShipmentAttachmentItem } from './ShipmentAttachmentItem';
import { ShipmentHistory } from './ShipmentHistory';
import { ShipmentNotes } from './ShipmentNotes';
import { ShipmentTags } from './ShipmentTags';

type ShipmentStatsProps = {
  item: Shipment;
  onSelect?: (id: string) => void;
  compact?: boolean;
};

export function ShipmentStats({ item, onSelect, compact }: ShipmentStatsProps) {
  const [draft, setDraft] = useState('');

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    if (draft.trim().length === 0) {
      return;
    }
    setDraft('');
  };

  return (
    <article className="shipment-stats">
      <ShipmentNotes items={[item]} />
      <ShipmentTags items={[item]} />
      <ShipmentHistory items={[item]} />
      <ShipmentAttachmentItem item={item} />
      <Icon variant="ghost" />
      <Link>Print</Link>
      <Button size="small">Reject</Button>
    </article>
  );
}
