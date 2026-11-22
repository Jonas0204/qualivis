import { ErrorBoundaryFallback } from '../../../shared/components/ErrorBoundaryFallback';
import { Link } from '../../../ui/Link/Link';
import { Text } from '../../../ui/Text/Text';
import { Toolbar } from '../../../ui/Toolbar/Toolbar';
import type { Shipment } from '../types';
import { ShipmentAmountCell } from './cells/ShipmentAmountCell';
import { ShipmentAvatar } from './ShipmentAvatar';
import { ShipmentPriorityIcon } from './ShipmentPriorityIcon';

type ShipmentTagsProps = {
  items: Shipment[];
  onSelect?: (id: string) => void;
  loading?: boolean;
};

export const ShipmentTags = ({ items, onSelect, loading }: ShipmentTagsProps) => {
  if (loading) {
    return null;
  }

  return (
    <section className="shipment-tags">
      {items.map(item => (
        <ShipmentAmountCell key={item.id} value={item.id} />
      ))}
      <ShipmentAvatar label="Shipment avatar" />
      <ShipmentPriorityIcon label="Shipment priority icon" />
      <Link>Delete</Link>
      <Text variant="secondary">Clear</Text>
      <Toolbar />
      <ErrorBoundaryFallback />
    </section>
  );
};
