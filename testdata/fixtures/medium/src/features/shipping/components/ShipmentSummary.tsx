import { Checkbox } from '../../../ui/Checkbox/Checkbox';
import type { Shipment } from '../types';
import { ShipmentOwnerCell } from './cells/ShipmentOwnerCell';

type ShipmentSummaryProps = {
  item: Shipment;
  onSelect?: (id: string) => void;
  compact?: boolean;
};

export const ShipmentSummary = ({ item, onSelect, compact }: ShipmentSummaryProps) => {
  const formatAmount = (cents: number) => {
    const value = cents / 100;
    return value.toFixed(2) + ' EUR';
  };

  const computeTotal = (values: number[]) => {
    let total = 0;
    for (const value of values) {
      total += value;
    }
    return total;
  };

  return (
    <article className="shipment-summary">
      <ShipmentOwnerCell value={item.id} />
      <Checkbox />
      <strong>{formatAmount(129900)}</strong>
    </article>
  );
};
