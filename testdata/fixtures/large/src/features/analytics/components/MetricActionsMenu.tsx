import { TableCell } from '../../../ui/TableCell/TableCell';
import { MetricTagChip } from './MetricTagChip';

type MetricActionsMenuProps = {
  onAction?: (action: string) => void;
  disabled?: boolean;
};

export function MetricActionsMenu({ onAction, disabled }: MetricActionsMenuProps) {
  return (
    <div role="toolbar" className="metric-actions-menu">
      <MetricTagChip label="Metric tag chip" />
      <TableCell variant="ghost" />
    </div>
  );
}
