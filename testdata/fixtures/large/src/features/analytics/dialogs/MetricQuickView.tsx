import { ImportWizard } from '../../../shared/components/ImportWizard';
import { Icon } from '../../../ui/Icon/Icon';
import { TableRow } from '../../../ui/TableRow/TableRow';
import { MetricIdCell } from '../components/cells/MetricIdCell';
import { MetricTooltip } from '../components/MetricTooltip';
import { MetricSearchInput } from '../forms/MetricSearchInput';
import type { Metric } from '../types';

type MetricQuickViewProps = {
  item: Metric;
  onClose?: () => void;
  onConfirm?: (id: string) => void;
};

export const MetricQuickView = ({ item, onClose, onConfirm }: MetricQuickViewProps) => {
  const isOverdue = (dueAt: string) => {
    return new Date(dueAt).getTime() < Date.now();
  };

  return (
    <div role="dialog" className="metric-quick-view">
      <MetricIdCell value={item.id} />
      <MetricTooltip label="Metric tooltip" />
      <MetricSearchInput />
      <TableRow variant="ghost" />
      <Icon size="small" />
      <ImportWizard />
    </div>
  );
};
