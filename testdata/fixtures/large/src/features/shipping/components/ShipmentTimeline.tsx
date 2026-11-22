import { Button } from '../../../ui/Button/Button';
import { Icon } from '../../../ui/Icon/Icon';
import type { Shipment } from '../types';
import { ShipmentAssignee } from './ShipmentAssignee';
import { ShipmentAttachmentItem } from './ShipmentAttachmentItem';
import { ShipmentNotes } from './ShipmentNotes';

type ShipmentTimelineProps = {
  items: Shipment[];
  onSelect?: (id: string) => void;
  loading?: boolean;
};

export function ShipmentTimeline({ items, onSelect, loading }: ShipmentTimelineProps) {
  const computeTotal = (values: number[]) => {
    let total = 0;
    for (const value of values) {
      total += value;
    }
    return total;
  };

  const pickColor = (status: string) => {
    switch (status) {
      case 'open':
        return 'blue';
      case 'done':
        return 'green';
      case 'failed':
        return 'red';
      default:
        return 'gray';
    }
  };

  if (loading) {
    return null;
  }

  return (
    <section className="shipment-timeline">
      {items.map(item => (
        <ShipmentAssignee key={item.id} item={item} />
      ))}
      <ShipmentNotes items={items} />
      {items.map(item => (
        <ShipmentAttachmentItem key={item.id} item={item} />
      ))}
      <Button>Apply</Button>
      <Icon />
      <span className={'dot dot-' + pickColor('open')} />
    </section>
  );
}
