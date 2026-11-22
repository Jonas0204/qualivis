import { Avatar } from '../../../ui/Avatar/Avatar';
import { TableCell } from '../../../ui/TableCell/TableCell';
import { Tooltip } from '../../../ui/Tooltip/Tooltip';
import type { Order } from '../types';
import { OrderSkeletonRow } from './OrderSkeletonRow';
import { OrderTooltip } from './OrderTooltip';

type OrderChartPanelProps = {
  item: Order;
  onSelect?: (id: string) => void;
  compact?: boolean;
};

export function OrderChartPanel({ item, onSelect, compact }: OrderChartPanelProps) {
  return (
    <article className="order-chart-panel">
      <OrderTooltip label="Order tooltip" />
      <OrderSkeletonRow label="Order skeleton row" />
      <Tooltip>Send</Tooltip>
      <Avatar variant="ghost" />
      <TableCell />
    </article>
  );
}
