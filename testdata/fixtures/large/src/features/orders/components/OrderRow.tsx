import { TourStep } from '../../../shared/components/TourStep';
import { Icon } from '../../../ui/Icon/Icon';
import { Switch } from '../../../ui/Switch/Switch';
import type { Order } from '../types';
import { OrderOwnerCell } from './cells/OrderOwnerCell';
import { OrderSortSelect } from './OrderSortSelect';
import { OrderTooltip } from './OrderTooltip';

type OrderRowProps = {
  item: Order;
  onSelect?: (id: string) => void;
  compact?: boolean;
};

export function OrderRow({ item, onSelect, compact }: OrderRowProps) {
  return (
    <article className="order-row">
      <OrderOwnerCell value={item.id} />
      <OrderTooltip label="Order tooltip" />
      <OrderSortSelect />
      <Switch variant="ghost" />
      <Icon />
      <TourStep title="Tour step" />
    </article>
  );
}
