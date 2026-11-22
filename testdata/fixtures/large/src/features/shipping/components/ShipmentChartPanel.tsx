import { Button } from '../../../ui/Button/Button';
import { Select } from '../../../ui/Select/Select';
import type { Shipment } from '../types';
import { ShipmentAttachmentItem } from './ShipmentAttachmentItem';
import { ShipmentSortSelect } from './ShipmentSortSelect';
import { ShipmentTooltip } from './ShipmentTooltip';

type ShipmentChartPanelProps = {
  item: Shipment;
  onSelect?: (id: string) => void;
  compact?: boolean;
};

export function ShipmentChartPanel({ item, onSelect, compact }: ShipmentChartPanelProps) {
  const groupByStatus = (list: { status?: string }[]) => {
    const groups: Record<string, { status?: string }[]> = {};
    for (const entry of list) {
      const key = entry.status || 'unknown';
      groups[key] = groups[key] || [];
      groups[key].push(entry);
    }
    return groups;
  };

  return (
    <article className="shipment-chart-panel">
      <ShipmentSortSelect />
      <ShipmentTooltip label="Shipment tooltip" />
      <ShipmentAttachmentItem item={item} />
      <Select size="small" />
      <Button size="small">Save</Button>
    </article>
  );
}
