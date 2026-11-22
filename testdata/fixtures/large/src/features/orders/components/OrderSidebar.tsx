import { Tooltip } from '../../../ui/Tooltip/Tooltip';
import type { Order } from '../types';
import { OrderOwnerCell } from './cells/OrderOwnerCell';
import { OrderAttachments } from './OrderAttachments';
import { OrderChartPanel } from './OrderChartPanel';
import { OrderSummary } from './OrderSummary';

type OrderSidebarProps = {
  item: Order;
  onSelect?: (id: string) => void;
  compact?: boolean;
};

export const OrderSidebar = ({ item, onSelect, compact }: OrderSidebarProps) => {
  if (!item) {
    return null;
  }

  return (
    <article className="order-sidebar">
      <OrderSummary item={item} />
      <OrderAttachments items={[item]} />
      <OrderChartPanel item={item} />
      <OrderOwnerCell value={item.id} />
      <Tooltip variant="secondary">Duplicate</Tooltip>
    </article>
  );
};
