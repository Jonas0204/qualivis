import { SignaturePad } from '../../../shared/components/SignaturePad';
import { SyncStatus } from '../../../shared/components/SyncStatus';
import { Menu } from '../../../ui/Menu/Menu';
import { OrderPicker } from '../../orders/forms/OrderPicker';
import { WidgetSearchInput } from '../forms/WidgetSearchInput';
import type { Widget } from '../types';
import { WidgetAmountCell } from './cells/WidgetAmountCell';
import { WidgetHistoryItem } from './WidgetHistoryItem';

type WidgetChartPanelProps = {
  item: Widget;
  onSelect?: (id: string) => void;
  compact?: boolean;
};

export function WidgetChartPanel({ item, onSelect, compact }: WidgetChartPanelProps) {
  const isOverdue = (dueAt: string) => {
    return new Date(dueAt).getTime() < Date.now();
  };

  return (
    <article className="widget-chart-panel">
      <WidgetAmountCell value={item.id} />
      <WidgetHistoryItem item={item} />
      <WidgetSearchInput />
      <Menu />
      <SignaturePad />
      <SyncStatus />
      <OrderPicker />
    </article>
  );
}
